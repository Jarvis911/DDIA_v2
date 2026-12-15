"use client";

import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import {
  BookOpen,
  Sliders,
  Layers,
  GraduationCap,
  FileText,
  Search,
  Sun,
  Moon,
  Menu,
  X,
  CheckCircle2,
  Lock,
  Sparkles,
  ChevronRight,
  ChevronDown,
  Trophy,
  Languages,
  LogIn,
  LogOut,
  Cloud,
  CloudOff,
  Loader2,
  RefreshCw,
} from "lucide-react";
import {
  BOOK_CHAPTERS,
  CHAPTER_1_LESSONS,
  CHAPTER_1_FLASHCARDS,
  CHAPTER_1_QUIZ,
} from "@/data/chapter1";
import {
  BOOK_CHAPTERS_VI,
  CHAPTER_1_LESSONS_VI,
} from "@/data/chapter1.vi";
import { UI_STRINGS, type Lang } from "@/data/i18n";
import { authClient } from "@/lib/auth-client";
import { LessonView } from "./LessonView";
import { TradeOffLab } from "./TradeOffLab";
import { FlashcardDeck } from "./FlashcardDeck";
import { QuizPanel } from "./QuizPanel";
import { CheatSheetView } from "./CheatSheetView";
import { AuthModal } from "./AuthModal";

type ModeTab = "guide" | "lab" | "flashcards" | "quiz" | "cheatsheet";
type SyncStatus = "local" | "loading" | "syncing" | "synced" | "error";

const GUEST_STORAGE_KEY = "ddia-v2-ch1-progress-v1";
const LANG_STORAGE_KEY = "ddia-lang";

interface ProgressState {
  completedLessons: string[];
  masteredCards: string[];
  bestQuizScore: number | null;
}

const EMPTY_PROGRESS: ProgressState = {
  completedLessons: [],
  masteredCards: [],
  bestQuizScore: null,
};

function readLocalProgress(key: string): ProgressState {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return EMPTY_PROGRESS;
    const parsed = JSON.parse(saved) as Partial<ProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons
        : [],
      masteredCards: Array.isArray(parsed.masteredCards)
        ? parsed.masteredCards
        : [],
      bestQuizScore:
        typeof parsed.bestQuizScore === "number" ? parsed.bestQuizScore : null,
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

function hasAnyProgress(p: ProgressState): boolean {
  return (
    p.completedLessons.length > 0 ||
    p.masteredCards.length > 0 ||
    p.bestQuizScore !== null
  );
}

export function StudyShell() {
  const [lang, setLang] = useState<Lang>("en");
  const [activeTab, setActiveTab] = useState<ModeTab>("guide");
  const [activeLessonId, setActiveLessonId] = useState<string>(
    CHAPTER_1_LESSONS[0].id
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [roadmapExpanded, setRoadmapExpanded] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDark, setIsDark] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const [progress, setProgress] = useState<ProgressState>(EMPTY_PROGRESS);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("local");
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  const { data: session, isPending: sessionLoading } = authClient.useSession();
  const userId = session?.user?.id ?? null;

  const isHydratingRef = useRef(true);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hydratedUserIdRef = useRef<string | null | undefined>(undefined);

  const t = UI_STRINGS[lang];
  const isVi = lang === "vi";
  const lessons = isVi ? CHAPTER_1_LESSONS_VI : CHAPTER_1_LESSONS;
  const bookChapters = isVi ? BOOK_CHAPTERS_VI : BOOK_CHAPTERS;

  // Initial theme & language load
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    try {
      const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
      if (savedLang === "vi" || savedLang === "en") {
        setLang(savedLang);
        document.documentElement.lang = savedLang;
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Push progress to Neon Postgres for signed-in users
  const pushProgressToCloud = useCallback(
    async (nextProgress: ProgressState, nextLang: Lang, merge = false) => {
      setSyncStatus("syncing");
      try {
        const res = await fetch("/api/progress", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...nextProgress,
            preferredLang: nextLang,
            merge,
          }),
        });
        if (!res.ok) throw new Error("Sync failed");
        const data = (await res.json()) as {
          progress: ProgressState & { preferredLang?: Lang };
          updatedAt: string;
        };
        setSyncStatus("synced");
        setLastSyncedAt(data.updatedAt);
        return data.progress;
      } catch {
        setSyncStatus("error");
        return null;
      }
    },
    []
  );

  // Hydrate progress whenever auth user changes (Guest <-> Signed-in Account)
  useEffect(() => {
    if (sessionLoading) return;
    if (hydratedUserIdRef.current === userId) return;
    hydratedUserIdRef.current = userId;

    let cancelled = false;

    async function hydrate() {
      isHydratingRef.current = true;

      if (!userId) {
        // Guest mode: read browser localStorage
        const guest = readLocalProgress(GUEST_STORAGE_KEY);
        if (!cancelled) {
          setProgress(guest);
          setSyncStatus("local");
          setLastSyncedAt(null);
          isHydratingRef.current = false;
        }
        return;
      }

      // Authenticated mode: fetch from Neon Postgres & merge any guest progress once
      setSyncStatus("loading");
      const guestProgress = readLocalProgress(GUEST_STORAGE_KEY);
      const userCacheKey = `ddia-v2-ch1-progress:${userId}`;

      try {
        const res = await fetch("/api/progress", { cache: "no-store" });
        if (!res.ok) throw new Error("Failed to load progress");
        const data = (await res.json()) as {
          exists: boolean;
          progress: ProgressState & { preferredLang?: Lang };
          updatedAt: string | null;
        };

        if (cancelled) return;

        if (hasAnyProgress(guestProgress)) {
          // Merge guest progress into cloud account, then clear guest key
          const currentLang: Lang =
            localStorage.getItem(LANG_STORAGE_KEY) === "vi" ? "vi" : "en";
          const merged = await pushProgressToCloud(
            guestProgress,
            currentLang,
            true
          );
          if (cancelled) return;
          const resolved = merged ?? data.progress;
          setProgress({
            completedLessons: resolved.completedLessons,
            masteredCards: resolved.masteredCards,
            bestQuizScore: resolved.bestQuizScore,
          });
          try {
            localStorage.removeItem(GUEST_STORAGE_KEY);
            localStorage.setItem(userCacheKey, JSON.stringify(resolved));
          } catch {
            // Ignore storage errors
          }
        } else {
          setProgress({
            completedLessons: data.progress.completedLessons,
            masteredCards: data.progress.masteredCards,
            bestQuizScore: data.progress.bestQuizScore,
          });
          if (data.exists && data.progress.preferredLang) {
            setLang(data.progress.preferredLang);
            document.documentElement.lang = data.progress.preferredLang;
            try {
              localStorage.setItem(LANG_STORAGE_KEY, data.progress.preferredLang);
            } catch {
              // Ignore
            }
          }
          setSyncStatus("synced");
          setLastSyncedAt(data.updatedAt);
          try {
            localStorage.setItem(userCacheKey, JSON.stringify(data.progress));
          } catch {
            // Ignore
          }
        }
      } catch {
        if (!cancelled) {
          // Offline fallback: read account-scoped local cache
          setProgress(readLocalProgress(userCacheKey));
          setSyncStatus("error");
        }
      } finally {
        if (!cancelled) {
          isHydratingRef.current = false;
        }
      }
    }

    hydrate();
    return () => {
      cancelled = true;
    };
  }, [userId, sessionLoading, pushProgressToCloud]);

  // Persist progress changes locally AND to Neon Postgres (debounced) when signed in
  useEffect(() => {
    if (isHydratingRef.current || sessionLoading) return;

    const storageKey = userId ? `ddia-v2-ch1-progress:${userId}` : GUEST_STORAGE_KEY;
    try {
      localStorage.setItem(storageKey, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }

    if (!userId) return;

    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    setSyncStatus("syncing");
    saveTimerRef.current = setTimeout(() => {
      pushProgressToCloud(progress, lang, false);
    }, 350);

    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [progress, lang, userId, sessionLoading, pushProgressToCloud]);

  // Close account dropdown on outside click
  useEffect(() => {
    if (!accountMenuOpen) return;
    const handleClick = () => setAccountMenuOpen(false);
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, [accountMenuOpen]);

  // Ctrl+K / Cmd+K quick search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setAuthModalOpen(false);
        setAccountMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSetLang = (next: Lang) => {
    setLang(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("ddia-theme", next ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  };

  const handleSignOut = async () => {
    setAccountMenuOpen(false);
    await authClient.signOut();
    hydratedUserIdRef.current = undefined;
  };

  const toggleLessonComplete = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      completedLessons: prev.completedLessons.includes(id)
        ? prev.completedLessons.filter((item) => item !== id)
        : [...prev.completedLessons, id],
    }));
  };

  const toggleCardMastered = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      masteredCards: prev.masteredCards.includes(id)
        ? prev.masteredCards.filter((item) => item !== id)
        : [...prev.masteredCards, id],
    }));
  };

  const handleCompleteQuiz = (score: number) => {
    setProgress((prev) => ({
      ...prev,
      bestQuizScore:
        prev.bestQuizScore === null ? score : Math.max(prev.bestQuizScore, score),
    }));
  };

  const jumpToLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setActiveTab("guide");
    setSidebarOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeLessonIndex = Math.max(
    0,
    lessons.findIndex((l) => l.id === activeLessonId)
  );
  const activeLesson = lessons[activeLessonIndex];

  const overallPercent = useMemo(() => {
    const lessonWeight =
      (progress.completedLessons.length / CHAPTER_1_LESSONS.length) * 50;
    const cardWeight =
      (progress.masteredCards.length / CHAPTER_1_FLASHCARDS.length) * 25;
    const quizWeight =
      ((progress.bestQuizScore ?? 0) / CHAPTER_1_QUIZ.length) * 25;
    return Math.round(lessonWeight + cardWeight + quizWeight);
  }, [progress]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const lessonWord = t.lesson.lessonWord;
    if (!q) {
      return lessons.map((l) => ({
        lessonId: l.id,
        badge: `${lessonWord} ${l.number}`,
        title: l.title,
        snippet: l.oneLineTakeaway,
      }));
    }
    const matches: Array<{
      lessonId: string;
      badge: string;
      title: string;
      snippet: string;
    }> = [];

    for (const l of lessons) {
      if (
        l.title.toLowerCase().includes(q) ||
        l.shortTitle.toLowerCase().includes(q) ||
        l.oneLineTakeaway.toLowerCase().includes(q) ||
        l.everydayAnalogy.title.toLowerCase().includes(q)
      ) {
        matches.push({
          lessonId: l.id,
          badge: `${lessonWord} ${l.number}`,
          title: l.title,
          snippet: l.oneLineTakeaway,
        });
      }
      for (const c of l.coreConcepts) {
        if (
          c.name.toLowerCase().includes(q) ||
          c.summary.toLowerCase().includes(q) ||
          c.concreteExample.toLowerCase().includes(q)
        ) {
          matches.push({
            lessonId: l.id,
            badge: `${l.number} • ${c.tag}`,
            title: c.name,
            snippet: c.summary,
          });
        }
      }
    }
    return matches.slice(0, 8);
  }, [searchQuery, lessons, t.lesson.lessonWord]);

  const navTabs: Array<{
    id: ModeTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
  }> = [
    {
      id: "guide",
      label: t.tabs.guide,
      icon: BookOpen,
      badge: `${progress.completedLessons.length}/${CHAPTER_1_LESSONS.length}`,
    },
    { id: "lab", label: t.tabs.lab, icon: Sliders },
    {
      id: "flashcards",
      label: t.tabs.flashcards,
      icon: Layers,
      badge: `${progress.masteredCards.length}/${CHAPTER_1_FLASHCARDS.length}`,
    },
    {
      id: "quiz",
      label: t.tabs.quiz,
      icon: GraduationCap,
      badge:
        progress.bestQuizScore !== null
          ? `${progress.bestQuizScore}/${CHAPTER_1_QUIZ.length}`
          : undefined,
    },
    { id: "cheatsheet", label: t.tabs.cheatsheet, icon: FileText },
  ];

  const userInitial = (
    session?.user?.name?.[0] ||
    session?.user?.email?.[0] ||
    "U"
  ).toUpperCase();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--text-primary)]">
      {/* Top Google-style App Bar */}
      <header className="no-print sticky top-0 z-40 h-16 bg-[var(--surface-canvas)]/92 backdrop-blur-md border-b border-[var(--border-hairline)]">
        <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-2.5 sm:gap-3">
          {/* Left: Mobile Menu + Brand Lockup */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen((s) => !s)}
              className="lg:hidden p-2 -ml-2 rounded-full hover:bg-[var(--surface-hover)] text-[var(--text-secondary)] cursor-pointer"
              aria-label={t.sidebar.toggleNavAria}
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setActiveTab("guide")}
              className="flex items-center gap-2.5 text-left cursor-pointer group min-w-0"
            >
              <div className="w-8 h-8 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)] grid grid-cols-2 gap-1 p-1.5 shrink-0">
                <span className="rounded-full bg-[#4285F4]" />
                <span className="rounded-full bg-[#EA4335]" />
                <span className="rounded-full bg-[#FBBC05]" />
                <span className="rounded-full bg-[#34A853]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-bold text-base tracking-tight text-[var(--text-primary)]">
                    DDIA v2
                  </span>
                  <span className="hidden sm:inline text-sm font-normal text-[var(--text-secondary)]">
                    Study Guide
                  </span>
                </div>
                <div className="text-[11px] text-[var(--text-muted)] truncate hidden sm:block">
                  {t.appSubtitle}
                </div>
              </div>
            </button>
          </div>

          {/* Center: Google-style Pill Search Trigger */}
          <button
            onClick={() => setSearchOpen(true)}
            className="hidden xl:flex items-center gap-2.5 w-full max-w-sm px-4 py-2 rounded-full bg-[var(--surface-container)] hover:bg-[var(--surface-hover)] border border-transparent hover:border-[var(--border-strong)] text-sm text-[var(--text-secondary)] transition-all cursor-pointer"
          >
            <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            <span className="flex-1 text-left truncate">{t.searchPlaceholder}</span>
            <kbd className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--surface-canvas)] border border-[var(--border-hairline)] text-[var(--text-muted)]">
              Ctrl K
            </kbd>
          </button>

          {/* Right: Mastery + Language Switcher + Search + Theme + Account */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--g-blue-bg)] text-[var(--g-blue-text)] text-xs font-semibold"
              title="Chapter 1 mastery"
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>
                {t.masteryLabel}: {overallPercent}%
              </span>
            </div>

            {/* EN / VI Switcher */}
            <div
              className="flex items-center bg-[var(--surface-container)] p-0.5 rounded-full border border-[var(--border-hairline)]"
              role="group"
              aria-label="Language switcher"
            >
              <Languages className="w-3.5 h-3.5 text-[var(--text-muted)] ml-2 mr-1 hidden sm:block" />
              <button
                onClick={() => handleSetLang("en")}
                className={`px-2 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  lang === "en"
                    ? "bg-[var(--g-blue)] text-[var(--g-on-primary)] shadow-xs"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
                aria-pressed={lang === "en"}
              >
                EN
              </button>
              <button
                onClick={() => handleSetLang("vi")}
                className={`px-2 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  lang === "vi"
                    ? "bg-[var(--g-blue)] text-[var(--g-on-primary)] shadow-xs"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
                aria-pressed={lang === "vi"}
              >
                VI
              </button>
            </div>

            <button
              onClick={() => setSearchOpen(true)}
              className="xl:hidden p-2 rounded-full hover:bg-[var(--surface-hover)] text-[var(--text-secondary)] cursor-pointer"
              aria-label={isVi ? "Tìm kiếm" : "Search"}
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-[var(--surface-hover)] text-[var(--text-secondary)] transition-colors cursor-pointer"
              aria-label={isDark ? t.theme.toLight : t.theme.toDark}
              title={isDark ? t.theme.toLight : t.theme.toDark}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Account Button / Avatar Menu */}
            {sessionLoading ? (
              <div className="w-9 h-9 rounded-full bg-[var(--surface-container)] animate-pulse" />
            ) : session?.user ? (
              <div
                className="relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setAccountMenuOpen((o) => !o)}
                  className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full border border-[var(--border-hairline)] hover:border-[var(--border-strong)] bg-[var(--surface-subtle)] transition-all cursor-pointer"
                  aria-label={isVi ? "Menu tài khoản" : "Account menu"}
                >
                  <span className="w-7 h-7 rounded-full bg-[var(--g-blue)] text-[var(--g-on-primary)] text-xs font-bold flex items-center justify-center">
                    {userInitial}
                  </span>
                  <span className="hidden sm:flex items-center gap-1 text-xs font-medium text-[var(--text-primary)] max-w-[110px] truncate">
                    {syncStatus === "syncing" || syncStatus === "loading" ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--g-blue)] shrink-0" />
                    ) : syncStatus === "error" ? (
                      <CloudOff className="w-3.5 h-3.5 text-[var(--g-red)] shrink-0" />
                    ) : (
                      <Cloud className="w-3.5 h-3.5 text-[var(--g-green)] shrink-0" />
                    )}
                    <span className="truncate">
                      {session.user.name || session.user.email}
                    </span>
                  </span>
                </button>

                {/* Google-style Account Popover */}
                {accountMenuOpen && (
                  <div className="absolute right-0 mt-2 w-72 rounded-3xl bg-[var(--surface-elevated)] border border-[var(--border-strong)] shadow-xl p-4 z-50 space-y-3">
                    <div className="flex items-center gap-3 pb-3 border-b border-[var(--border-hairline)]">
                      <div className="w-11 h-11 rounded-full bg-[var(--g-blue)] text-[var(--g-on-primary)] text-base font-bold flex items-center justify-center shrink-0">
                        {userInitial}
                      </div>
                      <div className="min-w-0">
                        <div className="font-display text-sm font-bold text-[var(--text-primary)] truncate">
                          {session.user.name || "Learner"}
                        </div>
                        <div className="text-xs text-[var(--text-secondary)] truncate">
                          {session.user.email}
                        </div>
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)] space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
                          {syncStatus === "syncing" || syncStatus === "loading" ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--g-blue)]" />
                              {isVi ? "Đang đồng bộ..." : "Syncing..."}
                            </>
                          ) : syncStatus === "error" ? (
                            <>
                              <CloudOff className="w-3.5 h-3.5 text-[var(--g-red)]" />
                              {isVi ? "Lỗi đồng bộ" : "Sync issue"}
                            </>
                          ) : (
                            <>
                              <Cloud className="w-3.5 h-3.5 text-[var(--g-green)]" />
                              {isVi ? "Đã lưu trên Cloud" : "Synced to Cloud"}
                            </>
                          )}
                        </span>
                        {syncStatus === "error" && (
                          <button
                            onClick={() => pushProgressToCloud(progress, lang, false)}
                            className="text-[11px] font-semibold text-[var(--g-blue)] hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <RefreshCw className="w-3 h-3" /> {isVi ? "Thử lại" : "Retry"}
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 text-center pt-1">
                        <div className="p-1.5 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-hairline)]">
                          <div className="font-mono text-xs font-bold text-[var(--text-primary)]">
                            {progress.completedLessons.length}/{CHAPTER_1_LESSONS.length}
                          </div>
                          <div className="text-[10px] text-[var(--text-muted)]">
                            {isVi ? "Bài học" : "Lessons"}
                          </div>
                        </div>
                        <div className="p-1.5 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-hairline)]">
                          <div className="font-mono text-xs font-bold text-[var(--text-primary)]">
                            {progress.masteredCards.length}/{CHAPTER_1_FLASHCARDS.length}
                          </div>
                          <div className="text-[10px] text-[var(--text-muted)]">
                            {isVi ? "Thẻ nhớ" : "Cards"}
                          </div>
                        </div>
                        <div className="p-1.5 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-hairline)]">
                          <div className="font-mono text-xs font-bold text-[var(--text-primary)]">
                            {progress.bestQuizScore ?? 0}/{CHAPTER_1_QUIZ.length}
                          </div>
                          <div className="text-[10px] text-[var(--text-muted)]">Quiz</div>
                        </div>
                      </div>
                      {lastSyncedAt && (
                        <div className="text-[10px] text-[var(--text-muted)] text-center">
                          {isVi ? "Cập nhật:" : "Updated:"}{" "}
                          {new Date(lastSyncedAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      )}
                    </div>

                    <button
                      onClick={handleSignOut}
                      className="w-full py-2.5 rounded-full border border-[var(--border-strong)] hover:bg-[var(--surface-hover)] text-xs font-semibold text-[var(--text-primary)] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      {isVi ? "Đăng xuất" : "Sign out"}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="px-3.5 py-2 rounded-full bg-[var(--g-blue)] hover:bg-[var(--g-blue-hover)] text-[var(--g-on-primary)] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{isVi ? "Đăng nhập" : "Sign in"}</span>
              </button>
            )}
          </div>
        </div>

        {/* Thin Google Blue reading progress bar along bottom edge */}
        <div className="h-[2px] w-full bg-transparent">
          <div
            className="h-full bg-[var(--g-blue)] transition-all duration-500"
            style={{ width: `${Math.max(4, overallPercent)}%` }}
          />
        </div>
      </header>

      {/* Main 3-Zone Workspace */}
      <div className="max-w-[1440px] w-full mx-auto flex-1 flex relative">
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          />
        )}

        <aside
          className={`no-print fixed lg:sticky top-16 left-0 z-30 h-[calc(100vh-4rem)] w-72 shrink-0 bg-[var(--surface-canvas)] border-r border-[var(--border-hairline)] overflow-y-auto p-4 transition-transform duration-200 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        >
          {/* Active Chapter Card */}
          <div className="p-3.5 rounded-2xl bg-[var(--g-blue-bg)]/55 border border-[var(--g-blue)]/25 mb-5">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--g-blue-text)]">
                {t.sidebar.activeChapterBadge}
              </span>
              <span className="font-mono text-[11px] font-bold text-[var(--g-blue-text)]">
                {overallPercent}%
              </span>
            </div>
            <div className="font-display text-sm font-bold text-[var(--text-primary)] leading-snug">
              {t.sidebar.activeChapterTitle}
            </div>
            <div className="h-1.5 rounded-full bg-[var(--surface-canvas)]/80 mt-2.5 overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--g-blue)] transition-all duration-300"
                style={{ width: `${overallPercent}%` }}
              />
            </div>

            {/* Cloud Sync Status Strip */}
            <div className="mt-2.5 pt-2 border-t border-[var(--g-blue)]/15 flex items-center justify-between text-[11px]">
              {session?.user ? (
                <span className="text-[var(--g-blue-text)] flex items-center gap-1.5 truncate">
                  {syncStatus === "syncing" || syncStatus === "loading" ? (
                    <Loader2 className="w-3 h-3 animate-spin shrink-0" />
                  ) : (
                    <Cloud className="w-3 h-3 text-[var(--g-green)] shrink-0" />
                  )}
                  <span className="truncate">
                    {syncStatus === "syncing"
                      ? isVi
                        ? "Đang đồng bộ..."
                        : "Syncing..."
                      : isVi
                        ? `Đã đồng bộ (${session.user.name || session.user.email})`
                        : `Synced (${session.user.name || session.user.email})`}
                  </span>
                </span>
              ) : (
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="text-[var(--g-blue-text)] hover:underline font-medium flex items-center gap-1 cursor-pointer"
                >
                  <Cloud className="w-3 h-3 shrink-0" />
                  {isVi ? "Đăng nhập để lưu đám mây" : "Sign in to sync progress"}
                </button>
              )}
            </div>
          </div>

          {/* Chapter 1 Lessons List */}
          <div className="mb-6">
            <div className="px-2.5 mb-2 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {t.sidebar.lessonsHeading}
            </div>
            <nav className="space-y-1">
              {lessons.map((lesson) => {
                const isActive =
                  activeTab === "guide" && activeLessonId === lesson.id;
                const done = progress.completedLessons.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    onClick={() => jumpToLesson(lesson.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-full text-sm flex items-center gap-2.5 transition-all cursor-pointer ${
                      isActive
                        ? "bg-[var(--g-blue-bg)] text-[var(--g-blue-text)] font-semibold"
                        : "text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="w-4 h-4 text-[var(--g-green)] shrink-0" />
                    ) : (
                      <span
                        className={`w-5 h-5 rounded-full text-[11px] font-mono flex items-center justify-center shrink-0 ${
                          isActive
                            ? "bg-[var(--g-blue)] text-[var(--g-on-primary)]"
                            : "bg-[var(--surface-container)] text-[var(--text-muted)]"
                        }`}
                      >
                        {lesson.number.split(".")[1]}
                      </span>
                    )}
                    <span className="truncate flex-1">{lesson.shortTitle}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* DDIA v2 Full Book Roadmap */}
          <div className="border-t border-[var(--border-hairline)] pt-4">
            <button
              onClick={() => setRoadmapExpanded((v) => !v)}
              className="w-full px-2.5 py-1.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <span>{t.sidebar.bookMapHeading}</span>
              {roadmapExpanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>

            <div className="mt-2 space-y-1">
              {(roadmapExpanded ? bookChapters : bookChapters.slice(0, 5)).map(
                (ch) => (
                  <div
                    key={ch.number}
                    className={`px-3 py-2 rounded-xl text-xs flex items-start gap-2.5 ${
                      ch.available
                        ? "bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
                        : "text-[var(--text-muted)] opacity-75"
                    }`}
                  >
                    <span className="font-mono font-bold shrink-0 mt-0.5">
                      {String(ch.number).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-medium leading-snug truncate">
                        {ch.title}
                      </div>
                      {!ch.available && (
                        <div className="text-[10px] text-[var(--text-muted)] flex items-center gap-1 mt-0.5">
                          <Lock className="w-2.5 h-2.5" /> {t.sidebar.comingNext}
                        </div>
                      )}
                    </div>
                  </div>
                )
              )}
              {!roadmapExpanded && (
                <button
                  onClick={() => setRoadmapExpanded(true)}
                  className="w-full text-center py-1.5 text-xs font-medium text-[var(--g-blue)] hover:underline cursor-pointer"
                >
                  {t.sidebar.showAllChapters}
                </button>
              )}
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 px-4 sm:px-8 py-6">
          <div className="max-w-4xl mx-auto">
            <div className="no-print mb-6 space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--surface-container)] text-[11px] font-semibold text-[var(--text-secondary)] mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-[var(--g-blue)]" />
                    {t.bookBadge}
                  </div>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                    {t.chapterTitle}
                  </h1>
                </div>
              </div>

              {/* Material 3 Segmented Pill Bar */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {navTabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium flex items-center gap-2 shrink-0 transition-all cursor-pointer ${
                        active
                          ? "bg-[var(--g-blue)] text-[var(--g-on-primary)] shadow-sm"
                          : "bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:bg-[var(--surface-container)] hover:text-[var(--text-primary)] border border-[var(--border-hairline)]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                      {tab.badge && (
                        <span
                          className={`text-[11px] font-mono px-1.5 py-0.5 rounded-full ${
                            active
                              ? "bg-black/15 text-[var(--g-on-primary)]"
                              : "bg-[var(--surface-canvas)] text-[var(--text-muted)]"
                          }`}
                        >
                          {tab.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {activeTab === "guide" && (
              <LessonView
                lang={lang}
                lesson={activeLesson}
                lessonIndex={activeLessonIndex}
                totalLessons={lessons.length}
                isCompleted={progress.completedLessons.includes(activeLesson.id)}
                onToggleComplete={toggleLessonComplete}
                onPrev={() => {
                  if (activeLessonIndex > 0) {
                    jumpToLesson(lessons[activeLessonIndex - 1].id);
                  }
                }}
                onNext={() => {
                  if (activeLessonIndex < lessons.length - 1) {
                    jumpToLesson(lessons[activeLessonIndex + 1].id);
                  }
                }}
                onOpenLab={() => {
                  setActiveTab("lab");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            )}

            {activeTab === "lab" && <TradeOffLab lang={lang} />}

            {activeTab === "flashcards" && (
              <FlashcardDeck
                lang={lang}
                masteredIds={progress.masteredCards}
                onToggleMastered={toggleCardMastered}
              />
            )}

            {activeTab === "quiz" && (
              <QuizPanel
                lang={lang}
                bestScore={progress.bestQuizScore}
                onCompleteQuiz={handleCompleteQuiz}
                onJumpToLesson={jumpToLesson}
              />
            )}

            {activeTab === "cheatsheet" && (
              <CheatSheetView lang={lang} onJumpToLesson={jumpToLesson} />
            )}
          </div>
        </main>
      </div>

      {/* Sign In / Sign Up Modal */}
      <AuthModal
        open={authModalOpen}
        lang={lang}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={() => {
          hydratedUserIdRef.current = undefined;
        }}
      />

      {/* Quick Search Modal (Ctrl+K) */}
      {searchOpen && (
        <div
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl bg-[var(--surface-elevated)] border border-[var(--border-strong)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--border-hairline)]">
              <Search className="w-5 h-5 text-[var(--g-blue)] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchModalPlaceholder}
                className="w-full bg-transparent text-sm sm:text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="p-1.5 rounded-full hover:bg-[var(--surface-hover)] text-[var(--text-muted)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-3 space-y-1">
              {searchResults.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--text-secondary)]">
                  {t.searchEmptyPrefix} &ldquo;{searchQuery}&rdquo;. {t.searchEmptyHint}
                </div>
              ) : (
                searchResults.map((res, idx) => (
                  <button
                    key={`${res.lessonId}-${idx}`}
                    onClick={() => jumpToLesson(res.lessonId)}
                    className="w-full text-left p-3.5 rounded-2xl hover:bg-[var(--surface-hover)] transition-colors flex items-start justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <span className="inline-block text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--g-blue-bg)] text-[var(--g-blue-text)] mb-1">
                        {res.badge}
                      </span>
                      <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
                        {res.title}
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] line-clamp-2 mt-0.5">
                        {res.snippet}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-1" />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

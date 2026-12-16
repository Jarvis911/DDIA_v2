"use client";

import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  useCallback,
} from "react";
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
  ArrowUpRight,
  Library,
  NotebookText,
  Globe2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Trophy,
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
  CHAPTER_1_FLASHCARDS_VI,
  CHAPTER_1_QUIZ_VI,
  CHAPTER_1_LESSONS_VI,
} from "@/data/chapter1.vi";
import { UI_STRINGS, type Lang } from "@/data/i18n";
import { buildChapter, chapterUrl } from "@/data/course";
import { CourseLab } from "./CourseLab";
import { practice } from "@/data/applicationQuiz";
import { PracticeLab } from "./PracticeLab";
import { chapter3 } from "@/data/chapter3";
import { ModelLab } from "./ModelLab";
import { chapter2 } from "@/data/chapter2";
import { RequirementsLab, RequirementsSummary } from "./RequirementsLab";
import { authClient } from "@/lib/auth-client";
import { Vocabulary } from "./Vocabulary";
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
  chapter2Score: number | null;
  chapter3Score: number | null;
  chapterScores: Record<string, number>;
  bestQuizScore: number | null;
}

const EMPTY_PROGRESS: ProgressState = {
  completedLessons: [],
  masteredCards: [],
  chapter2Score: null,
  chapter3Score: null,
  chapterScores: {},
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
      chapter2Score:
        typeof parsed.chapter2Score === "number" ? parsed.chapter2Score : null,
      chapterScores: parsed.chapterScores ?? {},
      chapter3Score:
        typeof parsed.chapter3Score === "number" ? parsed.chapter3Score : null,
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
    p.chapter2Score !== null ||
    p.chapter3Score !== null ||
    Object.keys(p.chapterScores).length > 0 ||
    p.bestQuizScore !== null
  );
}

export function StudyShell() {
  const [vocab, setVocab] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [activeTab, setActiveTab] = useState<ModeTab>("guide");
  const [activeLessonId, setActiveLessonId] = useState<string>(
    CHAPTER_1_LESSONS[0].id,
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
  const [chapter, setChapter] = useState(1);
  const extra = useMemo(
    () =>
      chapter >= 4
        ? buildChapter(chapter, lang)
        : chapter === 3
          ? chapter3[lang]
          : chapter === 2
            ? chapter2[lang]
            : null,
    [chapter, lang],
  );
  const lessons = extra
    ? extra.lessons
    : isVi
      ? CHAPTER_1_LESSONS_VI
      : CHAPTER_1_LESSONS;
  const [applied, setApplied] = useState(true);
  const supplement = useMemo(
    () => (chapter <= 4 ? practice(lessons, lang) : null),
    [lessons, lang, chapter],
  );
  const baseCards = extra
    ? extra.cards
    : isVi
      ? CHAPTER_1_FLASHCARDS_VI
      : CHAPTER_1_FLASHCARDS;
  const cards = useMemo(
    () => (supplement ? [...baseCards, ...supplement.cards] : baseCards),
    [baseCards, supplement],
  );
  const questions =
    supplement && applied
      ? supplement.questions
      : extra
        ? extra.questions
        : isVi
          ? CHAPTER_1_QUIZ_VI
          : CHAPTER_1_QUIZ;
  const scoreKey =
    chapter === 3 ? "chapter3Score" : extra ? "chapter2Score" : "bestQuizScore";
  const bestScore =
    chapter >= 4
      ? (progress.chapterScores[chapter] ?? null)
      : progress[scoreKey];
  const mastered = cards
    .filter((c) => progress.masteredCards.includes(c.id))
    .map((c) => c.id);
  const completed = lessons.filter((l) =>
    progress.completedLessons.includes(l.id),
  ).length;
  const chapterLabel = (isVi ? "Chương " : "Chapter ") + chapter;
  const searchHint =
    (isVi ? "Tìm trong " : "Search ") +
    chapterLabel +
    (chapter >= 4
      ? " (" + lessons[0].coreConcepts.map((c) => c.name).join(", ") + ")"
      : chapter === 3
        ? " (SQL, Cypher, CQRS…)"
        : " (SLO, p99, fan-out…)");
  const bookChapters = isVi ? BOOK_CHAPTERS_VI : BOOK_CHAPTERS;

  const openPortal = (words: boolean) => {
    setVocab(words);
    setSidebarOpen(false);
    window.location.hash = words ? "vocabulary" : "study";
    window.scrollTo(0, 0);
  };
  useEffect(() => {
    const follow = () => setVocab(location.hash === "#vocabulary");
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);

  // Initial theme & language load
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    try {
      const saved = Number(localStorage.getItem("ddia-chapter"));
      if (Number.isInteger(saved) && saved >= 2 && saved <= 14) {
        setChapter(saved);
        setActiveLessonId(
          saved >= 4
            ? "c" + saved + "-1"
            : (saved === 3 ? chapter3 : chapter2).en.lessons[0].id,
        );
      }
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
    [],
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
            true,
          );
          if (cancelled) return;
          const resolved = merged ?? data.progress;
          setProgress({
            completedLessons: resolved.completedLessons,
            masteredCards: resolved.masteredCards,
            bestQuizScore: resolved.bestQuizScore,
            chapter2Score: resolved.chapter2Score ?? null,
            chapterScores: resolved.chapterScores ?? {},
            chapter3Score: resolved.chapter3Score ?? null,
          });
          try {
            if (merged) localStorage.removeItem(GUEST_STORAGE_KEY);
            localStorage.setItem(userCacheKey, JSON.stringify(resolved));
          } catch {
            // Ignore storage errors
          }
        } else {
          setProgress({
            completedLessons: data.progress.completedLessons,
            masteredCards: data.progress.masteredCards,
            bestQuizScore: data.progress.bestQuizScore,
            chapter2Score: data.progress.chapter2Score ?? null,
            chapterScores: data.progress.chapterScores ?? {},
            chapter3Score: data.progress.chapter3Score ?? null,
          });
          if (data.exists && data.progress.preferredLang) {
            setLang(data.progress.preferredLang);
            document.documentElement.lang = data.progress.preferredLang;
            try {
              localStorage.setItem(
                LANG_STORAGE_KEY,
                data.progress.preferredLang,
              );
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

    const storageKey = userId
      ? `ddia-v2-ch1-progress:${userId}`
      : GUEST_STORAGE_KEY;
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
        setSidebarOpen(false);
        setRoadmapExpanded(false);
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
    if (chapter >= 4) {
      setProgress((prev) => ({
        ...prev,
        chapterScores: {
          ...prev.chapterScores,
          [chapter]: Math.max(score, prev.chapterScores[chapter] ?? 0),
        },
      }));
      return;
    }
    setProgress((prev) => ({
      ...prev,
      [scoreKey]: Math.max(prev[scoreKey] ?? 0, score),
    }));
  };

  const jumpToLesson = (lessonId: string) => {
    if (vocab) openPortal(false);
    setActiveLessonId(lessonId);
    setActiveTab("guide");
    setSidebarOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeLessonIndex = Math.max(
    0,
    lessons.findIndex((l) => l.id === activeLessonId),
  );
  const activeLesson = lessons[activeLessonIndex];

  const switchChapter = (number: number) => {
    setRoadmapExpanded(false);
    setChapter(number);
    setSearchQuery("");
    jumpToLesson(
      number >= 4
        ? "c" + number + "-1"
        : number === 3
          ? chapter3.en.lessons[0].id
          : number === 2
            ? chapter2.en.lessons[0].id
            : CHAPTER_1_LESSONS[0].id,
    );
    try {
      localStorage.setItem("ddia-chapter", String(number));
    } catch {
      /* Storage unavailable */
    }
  };

  const overallPercent = Math.round(
    (completed / lessons.length) * 50 +
      (mastered.length / cards.length) * 25 +
      (Math.min(bestScore ?? 0, questions.length) / questions.length) * 25,
  );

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
        l.everydayAnalogy.title.toLowerCase().includes(q) ||
        l.studyGuide?.note.toLowerCase().includes(q) ||
        l.studyGuide?.sections.some((section) =>
          section.label.toLowerCase().includes(q),
        )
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
          c.tag.toLowerCase().includes(q) ||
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
      badge: `${completed}/${lessons.length}`,
    },
    {
      id: "lab",
      label:
        chapter >= 4
          ? isVi
            ? "Thực hành"
            : "Practice Lab"
          : chapter === 3
            ? isVi
              ? "Thực hành"
              : "Model Lab"
            : extra
              ? isVi
                ? "Thực hành"
                : "Metrics Lab"
              : t.tabs.lab,
      icon: Sliders,
    },
    {
      id: "flashcards",
      label: t.tabs.flashcards,
      icon: Layers,
      badge: `${mastered.length}/${cards.length}`,
    },
    {
      id: "quiz",
      label: t.tabs.quiz,
      icon: GraduationCap,
      badge:
        bestScore !== null ? `${bestScore}/${questions.length}` : undefined,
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
      <header className="appbar no-print">
        <div className="bar-inner">
          {!vocab && (
            <button
              className="lg:hidden"
              aria-label={t.sidebar.toggleNavAria}
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X /> : <Menu />}
            </button>
          )}
          <button
            className="brand"
            onClick={() => {
              openPortal(false);
              setActiveTab("guide");
            }}
          >
            <svg width="32" height="34" viewBox="0 0 32 34" aria-hidden>
              <path fill="#9274ff" d="M1 5 16 0l15 5-15 6z" />
              <path fill="#5024ce" d="M1 8l13.5 5v20L1 27z" />
              <path fill="#241447" d="M31 8l-13.5 5v20L31 27z" />
            </svg>
            DDIA <small>v2</small>
          </button>
          <nav className="portals">
            <button aria-pressed={!vocab} onClick={() => openPortal(false)}>
              <BookOpen />
              {isVi ? "Bài học" : "Study guide"}
            </button>
            <button aria-pressed={vocab} onClick={() => openPortal(true)}>
              <NotebookText />
              {isVi ? "Từ vựng" : "Vocabulary"}
            </button>
          </nav>
          <div className="bar-actions">
            <button
              className="search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label={isVi ? "Tìm bài học" : "Search lessons"}
            >
              <Search />
              <span>{isVi ? "Tìm bài học" : "Search lessons"}</span>
              <kbd>Ctrl K</kbd>
            </button>
            <button
              className="language"
              onClick={() => handleSetLang(isVi ? "en" : "vi")}
              aria-label={isVi ? "Switch to English" : "Chuyển sang tiếng Việt"}
            >
              <Globe2 />
              {isVi ? "VI" : "EN"}
            </button>
            <button
              onClick={toggleTheme}
              aria-label={isDark ? t.theme.toLight : t.theme.toDark}
            >
              {isDark ? <Sun /> : <Moon />}
            </button>
            {/* Account Button / Avatar Menu */}
            {sessionLoading ? (
              <div className="w-9 h-9 rounded-full bg-[var(--surface-container)] animate-pulse" />
            ) : session?.user ? (
              <div className="relative" onClick={(e) => e.stopPropagation()}>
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

                {/* Account Popover */}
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
                          {syncStatus === "syncing" ||
                          syncStatus === "loading" ? (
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
                            onClick={() =>
                              pushProgressToCloud(progress, lang, false)
                            }
                            className="text-[11px] font-semibold text-[var(--g-blue)] hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <RefreshCw className="w-3 h-3" />{" "}
                            {isVi ? "Thử lại" : "Retry"}
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 text-center pt-1">
                        <div className="p-1.5 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-hairline)]">
                          <div className="font-mono text-xs font-bold text-[var(--text-primary)]">
                            {completed}/{lessons.length}
                          </div>
                          <div className="text-[10px] text-[var(--text-muted)]">
                            {isVi ? "Bài học" : "Lessons"}
                          </div>
                        </div>
                        <div className="p-1.5 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-hairline)]">
                          <div className="font-mono text-xs font-bold text-[var(--text-primary)]">
                            {mastered.length}/{cards.length}
                          </div>
                          <div className="text-[10px] text-[var(--text-muted)]">
                            {isVi ? "Thẻ nhớ" : "Cards"}
                          </div>
                        </div>
                        <div className="p-1.5 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-hairline)]">
                          <div className="font-mono text-xs font-bold text-[var(--text-primary)]">
                            {bestScore ?? 0}/{questions.length}
                          </div>
                          <div className="text-[10px] text-[var(--text-muted)]">
                            Quiz
                          </div>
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
                className="primary"
              >
                <span>{isVi ? "Đăng nhập" : "Sign in"}</span>
              </button>
            )}
          </div>
        </div>
      </header>
      {vocab ? (
        <Vocabulary lang={lang} key={userId ?? "guest"} user={userId} />
      ) : (
        <div className="workspace">
          {sidebarOpen && (
            <div
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-20 bg-black/30 lg:hidden"
            />
          )}
          <aside className={"rail no-print " + (sidebarOpen ? "open" : "")}>
            <button
              className="chapter-picker"
              aria-expanded={roadmapExpanded}
              onClick={() => setRoadmapExpanded(!roadmapExpanded)}
            >
              <Library size={18} />
              {chapterLabel}
              <ChevronDown className="ml-auto" size={17} />
            </button>
            {roadmapExpanded && (
              <div className="book-map">
                {bookChapters.map((c) => (
                  <button
                    key={c.number}
                    disabled={!c.available}
                    onClick={() => switchChapter(c.number)}
                  >
                    {c.number}. {c.title} {!c.available && <Lock size={12} />}
                  </button>
                ))}
              </div>
            )}
            <h2>{bookChapters[chapter - 1].title}</h2>
            <div className="flex justify-between items-center text-xs text-[var(--text-secondary)]">
              <span>{isVi ? "Tiến độ chương" : "Chapter progress"}</span>
              <strong>{overallPercent}%</strong>
            </div>
            <div className="meter">
              <i style={{ width: overallPercent + "%" }} />
            </div>
            <div className="rail-label">
              {isVi ? "Bài học" : "Lessons"}
              <span>
                {completed}/{lessons.length}
              </span>
            </div>
            <nav>
              {lessons.map((l) => (
                <button
                  key={l.id}
                  aria-current={
                    activeTab === "guide" && l.id === activeLesson.id
                      ? "page"
                      : undefined
                  }
                  onClick={() => jumpToLesson(l.id)}
                >
                  <span className="num">{l.number}</span>
                  {l.shortTitle}
                  {progress.completedLessons.includes(l.id) && (
                    <CheckCircle2
                      size={15}
                      className="ml-auto text-[var(--g-green)]"
                    />
                  )}
                </button>
              ))}
            </nav>
            <div className="rail-label tools">
              {isVi ? "Công cụ học tập" : "Study tools"}
            </div>
            <nav>
              {navTabs.slice(1).map(({ id, label, icon: Icon, badge }) => (
                <button
                  key={id}
                  aria-current={activeTab === id ? "page" : undefined}
                  onClick={() => {
                    setActiveTab(id);
                    setSidebarOpen(false);
                    window.scrollTo(0, 0);
                  }}
                >
                  <Icon className="size-[17px]" />
                  {label}
                  {badge && <small className="ml-auto">{badge}</small>}
                </button>
              ))}
            </nav>
            <a
              className="source-link"
              href={chapterUrl(chapter)}
              target="_blank"
              rel="noreferrer"
            >
              <BookOpen size={16} />
              {isVi ? "Đọc trên O’Reilly" : "Read on O’Reilly"}{" "}
              <ArrowUpRight size={14} />
            </a>
          </aside>
          <main className="reader">
            <div className="crumbs no-print">
              <span>{chapterLabel}</span>
              <ChevronRight size={14} />
              <strong>
                {activeTab === "guide"
                  ? t.lesson.lessonWord + " " + activeLesson.number
                  : navTabs.find((tab) => tab.id === activeTab)?.label}
              </strong>
              {activeTab === "guide" && (
                <div className="flex ml-auto gap-2">
                  <button
                    aria-label={t.lesson.previous}
                    disabled={!activeLessonIndex}
                    onClick={() =>
                      jumpToLesson(lessons[activeLessonIndex - 1].id)
                    }
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    aria-label={t.lesson.nextLesson}
                    disabled={activeLessonIndex === lessons.length - 1}
                    onClick={() =>
                      jumpToLesson(lessons[activeLessonIndex + 1].id)
                    }
                  >
                    <ChevronRight />
                  </button>
                </div>
              )}
            </div>
            <div>
              {activeTab === "guide" && (
                <LessonView
                  lang={lang}
                  lesson={activeLesson}
                  lessonIndex={activeLessonIndex}
                  totalLessons={lessons.length}
                  isCompleted={progress.completedLessons.includes(
                    activeLesson.id,
                  )}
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

              {activeTab === "lab" && chapter <= 4 && (
                <PracticeLab chapter={chapter} key={chapter} vi={isVi} />
              )}
              {activeTab === "lab" &&
                (chapter >= 4 ? (
                  <CourseLab key={chapter} chapter={chapter} vi={isVi} />
                ) : chapter === 3 ? (
                  <ModelLab lang={lang} />
                ) : extra ? (
                  <RequirementsLab lang={lang} />
                ) : (
                  <TradeOffLab lang={lang} />
                ))}

              {activeTab === "flashcards" && (
                <FlashcardDeck
                  sourceCards={cards}
                  lang={lang}
                  masteredIds={mastered}
                  onToggleMastered={toggleCardMastered}
                />
              )}

              {activeTab === "quiz" && (
                <>
                  {supplement && (
                    <label className="block mb-4 text-sm font-medium">
                      {isVi ? "Chọn đề" : "Question set"}{" "}
                      <select
                        value={applied ? "apply" : "original"}
                        onChange={(e) => setApplied(e.target.value === "apply")}
                        className="ml-2 rounded border p-2 bg-[var(--surface-canvas)]"
                      >
                        <option value="apply">
                          {isVi ? "Vận dụng" : "Application"}
                        </option>
                        <option value="original">
                          {isVi ? "Ôn tập" : "Review"}
                        </option>
                      </select>
                    </label>
                  )}
                  <QuizPanel
                    key={chapter + "-" + applied}
                    chapter={chapter}
                    questions={questions}
                    lang={lang}
                    bestScore={bestScore}
                    onCompleteQuiz={handleCompleteQuiz}
                    onJumpToLesson={jumpToLesson}
                  />
                </>
              )}

              {activeTab === "cheatsheet" &&
                (extra ? (
                  <RequirementsSummary
                    title={
                      chapterLabel + " · " + bookChapters[chapter - 1].title
                    }
                    lang={lang}
                    lessons={lessons}
                    jump={jumpToLesson}
                  />
                ) : (
                  <CheatSheetView lang={lang} onJumpToLesson={jumpToLesson} />
                ))}
            </div>
          </main>
        </div>
      )}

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
                placeholder={extra ? searchHint : t.searchModalPlaceholder}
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
                  {t.searchEmptyPrefix} &ldquo;{searchQuery}&rdquo;.{" "}
                  {extra ? searchHint : t.searchEmptyHint}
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

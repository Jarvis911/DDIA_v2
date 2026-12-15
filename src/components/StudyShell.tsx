"use client";

import React, { useState, useEffect, useMemo } from "react";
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
import { LessonView } from "./LessonView";
import { TradeOffLab } from "./TradeOffLab";
import { FlashcardDeck } from "./FlashcardDeck";
import { QuizPanel } from "./QuizPanel";
import { CheatSheetView } from "./CheatSheetView";

type ModeTab = "guide" | "lab" | "flashcards" | "quiz" | "cheatsheet";

const STORAGE_KEY = "ddia-v2-ch1-progress-v1";
const LANG_STORAGE_KEY = "ddia-lang";

interface ProgressState {
  completedLessons: string[];
  masteredCards: string[];
  bestQuizScore: number | null;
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

  const [progress, setProgress] = useState<ProgressState>({
    completedLessons: [],
    masteredCards: [],
    bestQuizScore: null,
  });

  const t = UI_STRINGS[lang];
  const lessons = lang === "vi" ? CHAPTER_1_LESSONS_VI : CHAPTER_1_LESSONS;
  const bookChapters = lang === "vi" ? BOOK_CHAPTERS_VI : BOOK_CHAPTERS;

  // Load saved theme, language & progress from localStorage
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    try {
      const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
      if (savedLang === "vi" || savedLang === "en") {
        setLang(savedLang);
        document.documentElement.lang = savedLang;
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<ProgressState>;
        setProgress({
          completedLessons: parsed.completedLessons ?? [],
          masteredCards: parsed.masteredCards ?? [],
          bestQuizScore: parsed.bestQuizScore ?? null,
        });
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Save progress
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  // Ctrl+K / Cmd+K quick search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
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

  // Quick search results across active language lessons & concepts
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
            className="hidden lg:flex items-center gap-2.5 w-full max-w-sm xl:max-w-md px-4 py-2 rounded-full bg-[var(--surface-container)] hover:bg-[var(--surface-hover)] border border-transparent hover:border-[var(--border-strong)] text-sm text-[var(--text-secondary)] transition-all cursor-pointer"
          >
            <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            <span className="flex-1 text-left truncate">{t.searchPlaceholder}</span>
            <kbd className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--surface-canvas)] border border-[var(--border-hairline)] text-[var(--text-muted)]">
              Ctrl K
            </kbd>
          </button>

          {/* Right: Mastery Pill + Language Switcher (EN | VI) + Mobile Search + Theme Toggle */}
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

            {/* Google Material 3 Segmented EN / VI Language Switcher */}
            <div
              className="flex items-center bg-[var(--surface-container)] p-0.5 rounded-full border border-[var(--border-hairline)]"
              role="group"
              aria-label="Language switcher"
            >
              <Languages className="w-3.5 h-3.5 text-[var(--text-muted)] ml-2 mr-1 hidden sm:block" />
              <button
                onClick={() => handleSetLang("en")}
                className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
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
                className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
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
              className="lg:hidden p-2 rounded-full hover:bg-[var(--surface-hover)] text-[var(--text-secondary)] cursor-pointer"
              aria-label="Search"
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

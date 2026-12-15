"use client";

import React from "react";
import {
  CheckCircle2,
  Circle,
  Clock,
  Lightbulb,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  XCircle,
  BookOpen,
} from "lucide-react";
import type { Lesson } from "@/data/chapter1";
import { UI_STRINGS, type Lang } from "@/data/i18n";
import { LessonDiagram } from "./LessonDiagram";

interface LessonViewProps {
  lang: Lang;
  lesson: Lesson;
  lessonIndex: number;
  totalLessons: number;
  isCompleted: boolean;
  onToggleComplete: (id: string) => void;
  onPrev: () => void;
  onNext: () => void;
  onOpenLab: () => void;
}

const accentStyles: Record<
  Lesson["accent"],
  { pillBg: string; pillText: string; border: string }
> = {
  blue: {
    pillBg: "var(--g-blue-bg)",
    pillText: "var(--g-blue-text)",
    border: "var(--g-blue)",
  },
  green: {
    pillBg: "var(--g-green-bg)",
    pillText: "var(--g-green-text)",
    border: "var(--g-green)",
  },
  yellow: {
    pillBg: "var(--g-yellow-bg)",
    pillText: "var(--g-yellow-text)",
    border: "var(--g-yellow)",
  },
  red: {
    pillBg: "var(--g-red-bg)",
    pillText: "var(--g-red-text)",
    border: "var(--g-red)",
  },
  purple: {
    pillBg: "var(--g-purple-bg)",
    pillText: "var(--g-purple-text)",
    border: "var(--g-purple)",
  },
};

export function LessonView({
  lang,
  lesson,
  lessonIndex,
  totalLessons,
  isCompleted,
  onToggleComplete,
  onPrev,
  onNext,
  onOpenLab,
}: LessonViewProps) {
  const accent = accentStyles[lesson.accent];
  const t = UI_STRINGS[lang].lesson;

  return (
    <article className="space-y-6 pb-8">
      {/* Lesson Header Card */}
      <header className="m3-card p-6 sm:p-8 relative overflow-hidden">
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{ backgroundColor: accent.border }}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="px-3 py-1 rounded-full text-xs font-semibold font-mono"
              style={{ backgroundColor: accent.pillBg, color: accent.pillText }}
            >
              {t.lessonWord} {lesson.number} • {lessonIndex + 1} {t.ofWord} {totalLessons}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface-container)] text-[var(--text-secondary)] flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {lesson.readTime} {t.readSuffix}
            </span>
          </div>

          <button
            onClick={() => onToggleComplete(lesson.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              isCompleted
                ? "bg-[var(--g-green-bg)] text-[var(--g-green-text)] border border-[var(--g-green)]/30"
                : "bg-[var(--surface-container)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-[var(--g-green)]" /> {t.completed}
              </>
            ) : (
              <>
                <Circle className="w-4 h-4" /> {t.markAsRead}
              </>
            )}
          </button>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-tight">
          {lesson.title}
        </h1>

        {/* One-line Golden Summary */}
        <div
          className="mt-5 p-4 rounded-2xl border-l-4"
          style={{
            backgroundColor: accent.pillBg,
            borderLeftColor: accent.border,
          }}
        >
          <div
            className="text-[11px] font-bold uppercase tracking-wider mb-1 flex items-center gap-1.5"
            style={{ color: accent.pillText }}
          >
            <Sparkles className="w-3.5 h-3.5" /> {t.oneThingHeading}
          </div>
          <p className="text-sm sm:text-base font-medium text-[var(--text-primary)] leading-relaxed">
            {lesson.oneLineTakeaway}
          </p>
        </div>
      </header>

      {/* 60-Second TL;DR */}
      <section className="m3-card p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-3.5">
          <BookOpen className="w-4 h-4 text-[var(--g-blue)]" />
          <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
            {t.tldrHeading}
          </h2>
        </div>
        <ul className="space-y-2.5">
          {lesson.tldr.map((bullet, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-sm text-[var(--text-secondary)] leading-relaxed"
            >
              <span className="w-5 h-5 rounded-full bg-[var(--g-blue-bg)] text-[var(--g-blue-text)] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Everyday Real-World Analogy */}
      <section className="m3-card p-5 sm:p-6 bg-[var(--surface-subtle)]">
        <div className="flex items-start gap-3.5 mb-4">
          <div className="w-11 h-11 rounded-2xl bg-[var(--surface-canvas)] border border-[var(--border-hairline)] flex items-center justify-center text-2xl shrink-0 shadow-xs">
            {lesson.everydayAnalogy.emoji}
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--g-green)]">
              {t.analogyTag}
            </span>
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {lesson.everydayAnalogy.title}
            </h2>
          </div>
        </div>

        <p className="text-sm sm:text-[15px] text-[var(--text-primary)] leading-relaxed mb-4">
          {lesson.everydayAnalogy.story}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {lesson.everydayAnalogy.mappings.map((m, idx) => (
            <div
              key={idx}
              className="p-3 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-hairline)] flex items-center justify-between gap-2 text-xs"
            >
              <span className="text-[var(--text-secondary)] font-medium">
                {m.realWorld}
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[var(--g-blue)] shrink-0" />
              <span className="font-semibold text-[var(--text-primary)] text-right">
                {m.architecture}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Custom Interactive Diagram */}
      <section>
        <LessonDiagram diagramId={lesson.diagramId} lang={lang} />
      </section>

      {/* Core Concepts Breakdown */}
      <section className="space-y-3.5">
        <h2 className="font-display text-lg font-bold text-[var(--text-primary)] px-1">
          {t.keyIdeasHeading}
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {lesson.coreConcepts.map((concept) => (
            <div key={concept.name} className="m3-card m3-card-interactive p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {concept.name}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--surface-container)] text-[var(--text-secondary)]">
                  {concept.tag}
                </span>
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {concept.summary}
              </p>
              <div className="mt-3.5 p-3.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-xs sm:text-sm text-[var(--text-primary)]">
                <span className="font-semibold text-[var(--g-blue)] mr-1.5">
                  {t.realExampleLabel}
                </span>
                {concept.concreteExample}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Matrix (when available) */}
      {lesson.comparison && (
        <section className="m3-card p-5 sm:p-6 overflow-x-auto">
          <h2 className="font-display text-base font-bold text-[var(--text-primary)] mb-4">
            {lesson.comparison.title}
          </h2>
          <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[520px]">
            <thead>
              <tr className="border-b-2 border-[var(--border-hairline)] text-[var(--text-muted)]">
                <th className="py-2.5 pr-4 font-semibold">
                  {lesson.comparison.headers[0]}
                </th>
                <th className="py-2.5 px-4 font-semibold text-[var(--g-blue-text)]">
                  {lesson.comparison.headers[1]}
                </th>
                <th className="py-2.5 pl-4 font-semibold text-[var(--g-green-text)]">
                  {lesson.comparison.headers[2]}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {lesson.comparison.rows.map((row) => (
                <tr key={row.dimension} className="hover:bg-[var(--surface-subtle)]/60">
                  <td className="py-3 pr-4 font-semibold text-[var(--text-primary)]">
                    {row.dimension}
                  </td>
                  <td className="py-3 px-4 text-[var(--text-secondary)]">{row.left}</td>
                  <td className="py-3 pl-4 text-[var(--text-secondary)]">{row.right}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* Real-World Case Study: Bad vs Good */}
      <section className="m3-card p-5 sm:p-6 space-y-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--g-blue)]">
            {t.caseStudyTag}
          </span>
          <h2 className="font-display text-base font-bold text-[var(--text-primary)] mt-0.5">
            {t.inPracticePrefix} {lesson.realWorldCase.companyContext}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-[var(--g-red-bg)]/50 border border-[var(--g-red)]/25">
            <div className="text-xs font-bold text-[var(--g-red-text)] flex items-center gap-1.5 mb-2">
              <XCircle className="w-4 h-4" /> {t.whatGoesWrong}
            </div>
            <p className="text-sm text-[var(--text-primary)] leading-relaxed">
              {lesson.realWorldCase.badChoice}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[var(--g-green-bg)]/50 border border-[var(--g-green)]/25">
            <div className="text-xs font-bold text-[var(--g-green-text)] flex items-center gap-1.5 mb-2">
              <CheckCircle2 className="w-4 h-4" /> {t.smartArch}
            </div>
            <p className="text-sm text-[var(--text-primary)] leading-relaxed">
              {lesson.realWorldCase.goodChoice}
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[var(--text-secondary)] bg-[var(--surface-subtle)] px-4 py-3 rounded-xl">
          <strong className="text-[var(--text-primary)]">{t.whyItWorks} </strong>
          {lesson.realWorldCase.whyItWorks}
        </p>
      </section>

      {/* Must Remember + Common Pitfall */}
      <section className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-4">
        <div className="m3-card p-5 bg-[var(--g-green-bg)]/35 border-[var(--g-green)]/30">
          <h3 className="font-display text-sm font-bold text-[var(--g-green-text)] flex items-center gap-1.5 mb-3">
            <Lightbulb className="w-4 h-4" /> {t.mustRememberHeading}
          </h3>
          <ul className="space-y-2.5">
            {lesson.mustRemember.map((rule, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-[var(--g-green)] shrink-0 mt-0.5" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="m3-card p-5 bg-[var(--g-yellow-bg)]/45 border-[var(--g-yellow)]/35">
          <h3 className="font-display text-sm font-bold text-[var(--g-yellow-text)] flex items-center gap-1.5 mb-2">
            <AlertTriangle className="w-4 h-4" /> {t.watchOutPrefix}{" "}
            {lesson.commonPitfall.title}
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
            {lesson.commonPitfall.explanation}
          </p>
        </div>
      </section>

      {/* Bottom Lesson Navigation */}
      <footer className="m3-card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onPrev}
          disabled={lessonIndex === 0}
          className="px-4 py-2.5 rounded-full border border-[var(--border-hairline)] hover:bg-[var(--surface-hover)] text-sm font-medium text-[var(--text-primary)] flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-4 h-4" /> {t.previous}
        </button>

        <button
          onClick={() => onToggleComplete(lesson.id)}
          className={`px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer ${
            isCompleted
              ? "bg-[var(--g-green)] text-[var(--g-on-primary)]"
              : "bg-[var(--g-blue-bg)] text-[var(--g-blue-text)] hover:bg-[var(--g-blue)] hover:text-[var(--g-on-primary)]"
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {isCompleted ? t.lessonCompletedBtn : t.markCompleteBtn}
        </button>

        {lessonIndex < totalLessons - 1 ? (
          <button
            onClick={() => {
              if (!isCompleted) onToggleComplete(lesson.id);
              onNext();
            }}
            className="px-5 py-2.5 rounded-full bg-[var(--g-blue)] hover:bg-[var(--g-blue-hover)] text-[var(--g-on-primary)] text-sm font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            {t.nextLesson} <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => {
              if (!isCompleted) onToggleComplete(lesson.id);
              onOpenLab();
            }}
            className="px-5 py-2.5 rounded-full bg-[var(--g-green)] hover:opacity-95 text-[var(--g-on-primary)] text-sm font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            {t.tryLab} <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </footer>
    </article>
  );
}

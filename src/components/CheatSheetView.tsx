"use client";

import React from "react";
import { Printer, CheckCircle2, AlertTriangle, BookMarked } from "lucide-react";
import { CHAPTER_1_LESSONS } from "@/data/chapter1";
import { CHAPTER_1_LESSONS_VI } from "@/data/chapter1.vi";
import { UI_STRINGS, type Lang } from "@/data/i18n";

interface CheatSheetViewProps {
  lang: Lang;
  onJumpToLesson: (lessonId: string) => void;
}

export function CheatSheetView({ lang, onJumpToLesson }: CheatSheetViewProps) {
  const lessons = lang === "vi" ? CHAPTER_1_LESSONS_VI : CHAPTER_1_LESSONS;
  const t = UI_STRINGS[lang].cheatsheet;

  return (
    <div className="space-y-6">
      <div className="m3-card p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--g-blue)]">
            {t.badge}
          </span>
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)] mt-0.5">
            {t.title}
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1">{t.subtitle}</p>
        </div>
        <button
          onClick={() => window.print()}
          className="no-print px-4 py-2 rounded-full border border-[var(--border-strong)] hover:bg-[var(--surface-hover)] text-sm font-medium text-[var(--text-primary)] flex items-center gap-2 cursor-pointer"
        >
          <Printer className="w-4 h-4" /> {t.printBtn}
        </button>
      </div>

      <div className="p-5 rounded-2xl bg-[var(--g-blue-bg)]/60 border border-[var(--g-blue)]/30 text-center">
        <p className="font-display text-base sm:text-lg font-semibold text-[var(--g-blue-text)]">
          {t.quote}
        </p>
        <p className="text-xs text-[var(--text-secondary)] mt-1">{t.quoteAuthor}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {lessons.map((lesson) => (
          <div key={lesson.id} className="m3-card p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-[var(--surface-container)] text-[var(--text-secondary)]">
                  {lesson.number} • {lesson.shortTitle}
                </span>
                <span className="text-lg" aria-hidden="true">
                  {lesson.everydayAnalogy.emoji}
                </span>
              </div>

              <p className="text-sm font-semibold text-[var(--text-primary)] leading-snug">
                {lesson.oneLineTakeaway}
              </p>

              <div className="space-y-1.5 pt-1">
                {lesson.mustRemember.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--g-green)] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="p-2.5 rounded-xl bg-[var(--g-red-bg)]/50 text-xs text-[var(--g-red-text)] flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>
                  <strong>{t.avoidPrefix}</strong> {lesson.commonPitfall.title}
                </span>
              </div>
            </div>

            <button
              onClick={() => onJumpToLesson(lesson.id)}
              className="no-print text-xs font-semibold text-[var(--g-blue)] hover:underline flex items-center gap-1 self-start cursor-pointer"
            >
              <BookMarked className="w-3.5 h-3.5" /> {t.openLesson}
            </button>
          </div>
        ))}
      </div>

      <div className="m3-card p-5 sm:p-6 overflow-x-auto">
        <h3 className="font-display text-base font-bold text-[var(--text-primary)] mb-4">
          {t.matrixTitle}
        </h3>
        <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[560px]">
          <thead>
            <tr className="border-b border-[var(--border-strong)] text-[var(--text-muted)]">
              <th className="py-2.5 pr-4 font-semibold">{t.colAxis}</th>
              <th className="py-2.5 px-4 font-semibold">{t.colOptA}</th>
              <th className="py-2.5 pl-4 font-semibold">{t.colOptB}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-hairline)]">
            {t.matrixRows.map((row) => (
              <tr key={row.axis}>
                <td className="py-3 pr-4 font-semibold text-[var(--text-primary)]">
                  {row.axis}
                </td>
                <td className="py-3 px-4 text-[var(--text-secondary)]">
                  <strong>{row.aLabel}</strong> {row.aDesc}
                </td>
                <td className="py-3 pl-4 text-[var(--text-secondary)]">
                  <strong>{row.bLabel}</strong> {row.bDesc}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

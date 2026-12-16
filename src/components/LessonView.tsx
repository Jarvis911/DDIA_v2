"use client";

import { foundations } from "@/data/foundations";
import React, { useState } from "react";
import {
  CheckCircle2,
  Check,
  Timer,
  Clock,
  Lightbulb,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  XCircle,
  MessagesSquare,
} from "lucide-react";
import type { Lesson } from "@/data/chapter1";
import { UI_STRINGS, type Lang } from "@/data/i18n";
import { ArchitectureArt } from "./ArchitectureArt";
import { BookCase } from "./BookCase";
import { ModelLab } from "./ModelLab";
import { RequirementsLab } from "./RequirementsLab";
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
  const t = UI_STRINGS[lang].lesson;
  const vi = lang === "vi";
  const reading = foundations[lesson.number];
  return (
    <article className="lesson pb-8">
      <header className="lesson-cover">
        <div>
          <div className="cover-meta">
            <Clock size={15} />
            {lesson.readTime} {t.readSuffix}
          </div>
          <h1>{lesson.title}</h1>
          <button
            className="primary"
            aria-pressed={isCompleted}
            onClick={() => onToggleComplete(lesson.id)}
          >
            {isCompleted ? <CheckCircle2 size={17} /> : <Check size={17} />}
            {isCompleted ? t.completed : t.markAsRead}
          </button>
        </div>
        <ArchitectureArt chapter={lesson.number.split(".")[0]} />
      </header>
      {reading && (
        <section className="m3-card p-5 sm:p-6 space-y-4">
          <div className="text-xs font-medium text-[var(--g-blue-text)]">
            DDIA 2e · Chapter_{lesson.number.split(".")[0]}.pdf ·{" "}
            {vi ? "tr." : "pp."} {reading.pages}
          </div>
          <h2 className="text-xl font-semibold">{reading[lang][0]}</h2>
          {reading[lang].slice(1).map((part, i) => (
            <p key={i} className="leading-relaxed">
              {part}
            </p>
          ))}
          <a
            className="inline-block text-sm underline underline-offset-4 text-[var(--g-blue-text)]"
            href={"/foundations#c" + lesson.number.split(".")[0]}
            target="_blank"
            rel="noreferrer"
          >
            {vi
              ? "Đọc liền mạch chương 1–4 bằng tiếng Việt"
              : "Read chapters 1–4 together in Vietnamese"}{" "}
            ↗
          </a>
        </section>
      )}
      <BookCase number={lesson.number} vi={vi} />
      <section className="takeaway">
        <Lightbulb size={22} />
        <div>
          <h2>{vi ? "Ý chính" : "Key takeaway"}</h2>
          <p>{lesson.oneLineTakeaway}</p>
        </div>
      </section>
      <section className="brief">
        <h2>
          <Timer size={21} />
          {vi ? "Tóm tắt trong 60 giây" : "60-second summary"}
        </h2>
        <ol>
          {lesson.tldr.map((text, i) => (
            <li key={i}>
              <span>{i + 1}</span>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      {lesson.diagramId === "exercise" ? (
        <section className="m3-card p-6 space-y-4" key={lesson.id}>
          <h2 className="text-xl font-semibold">
            {vi ? "Cách phân tích" : "How to reason about it"}
          </h2>
          <p>{lesson.studyGuide?.note}</p>
          <h2 className="text-xl font-semibold">
            {lesson.everydayAnalogy.title}
          </h2>
          <p>{lesson.everydayAnalogy.story}</p>
          <details>
            <summary className="cursor-pointer font-semibold text-[var(--g-blue-text)]">
              {vi ? "Xem kết quả và giải thích" : "Reveal the outcome"}
            </summary>
            <p className="py-3">{lesson.workedResult}</p>
          </details>
          <h2 className="text-xl font-semibold">
            {vi ? "Tiếng Anh trong ngữ cảnh" : "English in context"}
          </h2>
          {lesson.coreConcepts.map((c) => (
            <p key={c.name}>
              <b>{c.name}</b> · {c.tag}
              <br />
              {c.concreteExample}
            </p>
          ))}
          <SelfCheck lesson={lesson} vi={vi} />
          {lesson.studyGuide && (
            <details className="border-t border-[var(--line)] pt-4">
              <summary className="cursor-pointer font-semibold">
                {vi
                  ? "Đối chiếu với DDIA · Ấn bản 2"
                  : "Read alongside DDIA · 2nd edition"}
              </summary>
              <p className="text-sm text-[var(--text-secondary)] my-3">
                {vi
                  ? "Bài tập được biên soạn để thực hành các chủ đề dưới đây. O’Reilly có thể yêu cầu đăng nhập để đọc toàn văn."
                  : "Original exercises for the topics below. O’Reilly may require sign-in for full access."}
              </p>
              <ul className="space-y-2 text-sm">
                {lesson.studyGuide.sections.map((section) => (
                  <li key={section.url}>
                    <a
                      className="text-[var(--g-blue-text)] underline underline-offset-4"
                      href={section.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {section.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
              <p className="text-sm mt-4 font-medium">
                {vi
                  ? "Đọc thêm cho chương này"
                  : "Further reading for this chapter"}
              </p>
              <a
                className="text-sm text-[var(--g-blue-text)] underline underline-offset-4"
                href={lesson.studyGuide.furtherReading.url}
                target="_blank"
                rel="noreferrer"
              >
                {lesson.studyGuide.furtherReading.label} ↗
              </a>
            </details>
          )}
        </section>
      ) : (
        <>
          <section className="m3-card p-5 sm:p-6 bg-[var(--surface-subtle)]">
            <div className="flex items-start gap-3.5 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-[var(--surface-canvas)] border border-[var(--border-hairline)] flex items-center justify-center text-2xl shrink-0 shadow-xs">
                <MessagesSquare className="text-[var(--g-blue)]" />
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
            {lesson.diagramId === "models" ? (
              <ModelLab key={lesson.id} lang={lang} index={lessonIndex} />
            ) : lesson.diagramId === "requirements" ? (
              <RequirementsLab key={lesson.id} lang={lang} lesson={lesson} />
            ) : (
              <LessonDiagram diagramId={lesson.diagramId} lang={lang} />
            )}
          </section>

          {/* Core Concepts Breakdown */}
          <section className="space-y-3.5">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)] px-1">
              {t.keyIdeasHeading}
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {lesson.coreConcepts.map((concept) => (
                <div
                  key={concept.name}
                  className="m3-card m3-card-interactive p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {concept.name}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--surface-container)] text-[var(--text-secondary)]">
                      {concept.tag}
                    </span>
                  </div>
                  {lesson.diagramId !== "models" && (
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {concept.summary}
                    </p>
                  )}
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
                    <tr
                      key={row.dimension}
                      className="hover:bg-[var(--surface-subtle)]/60"
                    >
                      <td className="py-3 pr-4 font-semibold text-[var(--text-primary)]">
                        {row.dimension}
                      </td>
                      <td className="py-3 px-4 text-[var(--text-secondary)]">
                        {row.left}
                      </td>
                      <td className="py-3 pl-4 text-[var(--text-secondary)]">
                        {row.right}
                      </td>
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
              <strong className="text-[var(--text-primary)]">
                {t.whyItWorks}{" "}
              </strong>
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
        </>
      )}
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
            {lesson.diagramId === "exercise" ||
            lesson.diagramId === "requirements" ||
            lesson.diagramId === "models"
              ? lang === "vi"
                ? "Thực hành"
                : "Try the lab"
              : t.tryLab}{" "}
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </footer>
    </article>
  );
}

function SelfCheck({ lesson, vi }: { lesson: Lesson; vi: boolean }) {
  const [answer, setAnswer] = useState<number | null>(null);
  const { companyContext, goodChoice, badChoice, whyItWorks } =
    lesson.realWorldCase;
  const [chapter, part] = lesson.number.split(".").map(Number);
  const right = (chapter + part) % 2;
  const options =
    right === 0 ? [goodChoice, badChoice] : [badChoice, goodChoice];
  return (
    <div className="space-y-3 border-t border-[var(--line)] pt-5">
      <h2 className="text-xl font-semibold">
        {vi ? "Tự kiểm tra" : "Check your understanding"}
      </h2>
      <p>{companyContext}</p>
      {options.map((option, i) => (
        <button
          key={i}
          type="button"
          aria-pressed={answer === i}
          onClick={() => setAnswer(i)}
          className="w-full text-left text-sm border border-[var(--line)] rounded-lg p-3 cursor-pointer hover:bg-[var(--surface-subtle)] aria-pressed:border-[var(--g-blue)] aria-pressed:bg-[var(--surface-subtle)]"
        >
          {i ? "B" : "A"} · {option}
        </button>
      ))}
      <div aria-live="polite">
        {answer !== null && (
          <p className="text-sm leading-relaxed">
            <strong>
              {answer === right
                ? vi
                  ? "Chính xác."
                  : "Correct."
                : vi
                  ? "Chưa đúng."
                  : "Not quite."}{" "}
              {goodChoice}
            </strong>{" "}
            · {whyItWorks}
          </p>
        )}
      </div>
    </div>
  );
}

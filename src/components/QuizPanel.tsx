"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import type { QuizQuestion } from "@/data/chapter1";
import { UI_STRINGS, type Lang } from "@/data/i18n";

interface QuizPanelProps {
  questions: QuizQuestion[];
  chapter: number;
  lang: Lang;
  bestScore: number | null;
  onCompleteQuiz: (score: number) => void;
  onJumpToLesson: (lessonId: string) => void;
}

export function QuizPanel({
  questions,
  chapter,
  lang,
  bestScore,
  onCompleteQuiz,
  onJumpToLesson,
}: QuizPanelProps) {
  const t = UI_STRINGS[lang].quiz;

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const total = questions.length;
  const pairedCases = chapter >= 4 && !questions[0]?.id.startsWith("apply-");

  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctIndex,
  ).length;

  const handleSelect = (qId: string, optionIdx: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    onCompleteQuiz(correctCount);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-6">
      <div className="m3-card p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            {t.title.replace("{chapter}", String(chapter))}
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            {pairedCases
              ? lang === "vi"
                ? "4 tình huống mới, mỗi tình huống 2 câu. Chấm điểm để xem lời giải và mở lại bài liên quan."
                : "Four original cases with two questions each. Submit for explanations and links back to each lesson."
              : t.subtitle}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {bestScore !== null && (
            <div className="px-4 py-2 rounded-full bg-[var(--g-green-bg)] text-[var(--g-green-text)] text-xs font-semibold flex items-center gap-1.5">
              <Trophy className="w-4 h-4" />
              {chapter > 4
                ? lang === "vi"
                  ? "Cao nhất qua các phiên bản"
                  : "All-time best"
                : lang === "vi"
                  ? "Cao nhất cả hai đề"
                  : "Best across sets"}{" "}
              {bestScore}/{total}
            </div>
          )}
          <div className="px-3.5 py-2 rounded-full bg-[var(--surface-container)] text-xs font-mono text-[var(--text-secondary)]">
            {answeredCount}/{total} {t.answeredSuffix}
          </div>
        </div>
      </div>

      {submitted && (
        <div
          className={`m3-card p-6 border-2 flex flex-wrap items-center justify-between gap-4 ${
            correctCount >= 6
              ? "border-[var(--g-green)] bg-[var(--g-green-bg)]/40"
              : "border-[var(--g-yellow)] bg-[var(--g-yellow-bg)]/40"
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[var(--surface-canvas)] flex items-center justify-center shadow-sm">
              <Trophy
                className={`w-6 h-6 ${
                  correctCount >= 6
                    ? "text-[var(--g-green)]"
                    : "text-[var(--g-yellow-text)]"
                }`}
              />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                {t.scoredPrefix} {correctCount} {t.scoredMid} {total} (
                {Math.round((correctCount / total) * 100)}%)
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                {correctCount === total
                  ? t.msgPerfect.replace("{chapter}", String(chapter))
                  : correctCount >= 6
                    ? t.msgGood
                    : t.msgTryAgain}
              </p>
            </div>
          </div>
          <button
            onClick={handleReset}
            className="px-4 py-2 rounded-full bg-[var(--g-blue)] text-[var(--g-on-primary)] text-sm font-medium flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> {t.retakeBtn}
          </button>
        </div>
      )}

      <div className="space-y-5">
        {questions.map((q, idx) => {
          const picked = answers[q.id];
          const isCorrect = picked === q.correctIndex;

          return (
            <div key={q.id} className="m3-card p-5 sm:p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[var(--surface-container)] text-[var(--text-secondary)]">
                    {t.questionWord} {idx + 1} {t.ofWord} {total}
                  </span>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] italic bg-[var(--surface-subtle)] px-3.5 py-2 rounded-xl border-l-3 border-[var(--g-blue)]">
                    {pairedCases ? (
                      <strong>
                        {lang === "vi" ? "Tình huống" : "Case"}{" "}
                        {Math.floor(idx / 2) + 1} ·{" "}
                      </strong>
                    ) : (
                      t.scenarioPrefix + " "
                    )}
                    {q.scenario}
                  </p>
                  <h3 className="font-display text-base font-semibold text-[var(--text-primary)] pt-1">
                    {q.question}
                  </h3>
                </div>
              </div>

              <div className="space-y-2.5">
                {q.options.map((opt, oIdx) => {
                  const isPicked = picked === oIdx;
                  const isRightOpt = q.correctIndex === oIdx;

                  let style =
                    "border-[var(--border-hairline)] bg-[var(--surface-canvas)] hover:bg-[var(--surface-subtle)]";
                  if (!submitted && isPicked) {
                    style =
                      "border-[var(--g-blue)] bg-[var(--g-blue-bg)]/60 text-[var(--g-blue-text)]";
                  } else if (submitted && isRightOpt) {
                    style =
                      "border-[var(--g-green)] bg-[var(--g-green-bg)]/60 text-[var(--g-green-text)]";
                  } else if (submitted && isPicked && !isRightOpt) {
                    style =
                      "border-[var(--g-red)] bg-[var(--g-red-bg)]/60 text-[var(--g-red-text)]";
                  }

                  return (
                    <button
                      key={oIdx}
                      onClick={() => handleSelect(q.id, oIdx)}
                      aria-pressed={isPicked}
                      disabled={submitted}
                      className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all flex items-start gap-3 ${
                        submitted ? "cursor-default" : "cursor-pointer"
                      } ${style}`}
                    >
                      <span className="w-6 h-6 rounded-full border border-current/30 flex items-center justify-center text-xs font-mono shrink-0 mt-0.5">
                        {String.fromCharCode(65 + oIdx)}
                      </span>
                      <span className="flex-1 leading-relaxed">{opt}</span>
                      {submitted && isRightOpt && (
                        <CheckCircle2 className="w-5 h-5 text-[var(--g-green)] shrink-0" />
                      )}
                      {submitted && isPicked && !isRightOpt && (
                        <XCircle className="w-5 h-5 text-[var(--g-red)] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`p-4 rounded-xl text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    isCorrect
                      ? "bg-[var(--g-green-bg)]/50 text-[var(--text-primary)]"
                      : "bg-[var(--g-yellow-bg)]/50 text-[var(--text-primary)]"
                  }`}
                >
                  <div>
                    <strong className="block mb-0.5">
                      {isCorrect ? t.spotOn : t.takeaway}
                    </strong>
                    <span className="text-[var(--text-secondary)]">
                      {q.explanation}
                    </span>
                  </div>
                  <button
                    onClick={() => onJumpToLesson(q.lessonId)}
                    className="shrink-0 text-xs font-semibold text-[var(--g-blue)] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> {t.reviewLesson}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="flex items-center justify-between m3-card p-5">
          <span className="text-sm text-[var(--text-secondary)]">
            {answeredCount < total
              ? `${t.moreToAnswerPrefix} ${total - answeredCount} ${t.moreToAnswerSuffix}`
              : t.allAnsweredPrompt}
          </span>
          <button
            onClick={handleSubmit}
            disabled={answeredCount < total}
            className="px-6 py-2.5 rounded-full bg-[var(--g-blue)] hover:bg-[var(--g-blue-hover)] text-[var(--g-on-primary)] text-sm font-semibold flex items-center gap-2 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-all"
          >
            {t.checkAnswersBtn} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

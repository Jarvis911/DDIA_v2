"use client";

import React, { useState, useMemo } from "react";
import {
  RotateCw,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Clock,
  Sparkles,
  Shuffle,
} from "lucide-react";
import { CHAPTER_1_FLASHCARDS } from "@/data/chapter1";
import { CHAPTER_1_FLASHCARDS_VI } from "@/data/chapter1.vi";
import { UI_STRINGS, type Lang } from "@/data/i18n";

interface FlashcardDeckProps {
  lang: Lang;
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
}

export function FlashcardDeck({
  lang,
  masteredIds,
  onToggleMastered,
}: FlashcardDeckProps) {
  const sourceCards = lang === "vi" ? CHAPTER_1_FLASHCARDS_VI : CHAPTER_1_FLASHCARDS;
  const t = UI_STRINGS[lang].flashcards;

  const [order, setOrder] = useState<string[]>(() =>
    CHAPTER_1_FLASHCARDS.map((c) => c.id)
  );
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [filterMode, setFilterMode] = useState<"all" | "learning">("all");

  const cards = useMemo(() => {
    const map = new Map(sourceCards.map((c) => [c.id, c]));
    return order.map((id) => map.get(id)!).filter(Boolean);
  }, [sourceCards, order]);

  const visibleCards =
    filterMode === "all"
      ? cards
      : cards.filter((c) => !masteredIds.includes(c.id));

  const safeIndex =
    visibleCards.length === 0 ? 0 : Math.min(index, visibleCards.length - 1);
  const currentCard = visibleCards[safeIndex];

  const handleNext = () => {
    setFlipped(false);
    setIndex((prev) =>
      visibleCards.length > 0 ? (prev + 1) % visibleCards.length : 0
    );
  };

  const handlePrev = () => {
    setFlipped(false);
    setIndex((prev) =>
      visibleCards.length > 0
        ? (prev - 1 + visibleCards.length) % visibleCards.length
        : 0
    );
  };

  const handleShuffle = () => {
    setFlipped(false);
    setIndex(0);
    setOrder((prev) => [...prev].sort(() => Math.random() - 0.5));
  };

  const isMastered = currentCard ? masteredIds.includes(currentCard.id) : false;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            {t.title}
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">{t.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-[var(--surface-container)] p-1 rounded-full">
            <button
              onClick={() => {
                setFilterMode("all");
                setIndex(0);
                setFlipped(false);
              }}
              className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-all ${
                filterMode === "all"
                  ? "bg-[var(--surface-elevated)] text-[var(--text-primary)] shadow-sm"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              {t.all} ({cards.length})
            </button>
            <button
              onClick={() => {
                setFilterMode("learning");
                setIndex(0);
                setFlipped(false);
              }}
              className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-all ${
                filterMode === "learning"
                  ? "bg-[var(--surface-elevated)] text-[var(--text-primary)] shadow-sm"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              {t.stillLearning} ({cards.length - masteredIds.length})
            </button>
          </div>
          <button
            onClick={handleShuffle}
            className="p-2 rounded-full border border-[var(--border-hairline)] hover:bg-[var(--surface-hover)] text-[var(--text-secondary)] cursor-pointer"
            title={t.shuffleTitle}
          >
            <Shuffle className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="m3-card p-4 flex items-center gap-4">
        <div className="text-xs font-semibold text-[var(--text-primary)] shrink-0">
          {masteredIds.length} / {CHAPTER_1_FLASHCARDS.length} {t.masteredCountSuffix}
        </div>
        <div className="flex-1 h-2 rounded-full bg-[var(--surface-container)] overflow-hidden">
          <div
            className="h-full rounded-full bg-[var(--g-green)] transition-all duration-300"
            style={{
              width: `${(masteredIds.length / CHAPTER_1_FLASHCARDS.length) * 100}%`,
            }}
          />
        </div>
        <span className="font-mono text-xs text-[var(--g-green-text)] font-bold">
          {Math.round((masteredIds.length / CHAPTER_1_FLASHCARDS.length) * 100)}%
        </span>
      </div>

      {visibleCards.length === 0 ? (
        <div className="m3-card p-10 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-[var(--g-green)] mx-auto" />
          <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
            {t.allMasteredTitle}
          </h3>
          <p className="text-sm text-[var(--text-secondary)]">{t.allMasteredDesc}</p>
          <button
            onClick={() => setFilterMode("all")}
            className="px-5 py-2 rounded-full bg-[var(--g-blue)] text-[var(--g-on-primary)] text-sm font-medium cursor-pointer"
          >
            {t.reviewAllBtn}
          </button>
        </div>
      ) : (
        <>
          <div
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === " " || e.key === "Enter") {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            className="perspective-1000 w-full cursor-pointer select-none focus:outline-none"
          >
            <div
              className={`relative w-full min-h-[295px] sm:min-h-[315px] transition-transform duration-500 transform-style-3d ${
                flipped ? "rotate-y-180" : ""
              }`}
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden m3-card p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--g-blue-bg)] text-[var(--g-blue-text)]">
                    {currentCard.topic}
                  </span>
                  <span className="text-xs font-mono text-[var(--text-muted)]">
                    {t.cardWord} {safeIndex + 1} {t.ofWord} {visibleCards.length}
                  </span>
                </div>

                <div className="my-auto py-6 text-center">
                  <div className="text-[11px] uppercase tracking-widest text-[var(--text-muted)] mb-3">
                    {t.questionLabel}
                  </div>
                  <h3 className="font-display text-lg sm:text-2xl font-bold text-[var(--text-primary)] leading-snug max-w-2xl mx-auto">
                    {currentCard.front}
                  </h3>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <RotateCw className="w-3.5 h-3.5" />
                  {t.tapToReveal}
                </div>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 m3-card p-6 sm:p-8 flex flex-col justify-between border-2 border-[var(--g-blue)] bg-[var(--surface-elevated)] shadow-md">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--g-green-bg)] text-[var(--g-green-text)]">
                    {t.answerPrefix} • {currentCard.topic}
                  </span>
                  <span className="text-xs font-mono text-[var(--text-muted)]">
                    {t.cardWord} {safeIndex + 1} {t.ofWord} {visibleCards.length}
                  </span>
                </div>

                <div className="my-auto py-4 space-y-4">
                  <p className="text-base sm:text-lg text-[var(--text-primary)] leading-relaxed text-center max-w-2xl mx-auto font-medium">
                    {currentCard.back}
                  </p>
                  <div className="max-w-xl mx-auto px-4 py-2.5 rounded-xl bg-[var(--g-yellow-bg)]/80 text-[var(--g-yellow-text)] text-xs sm:text-sm flex items-center justify-center gap-2 text-center">
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>
                      <strong>{t.memoryHook}</strong> {currentCard.memoryHook}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <RotateCw className="w-3.5 h-3.5" />
                  {t.tapToFlipBack}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={handlePrev}
              className="px-4 py-2.5 rounded-full border border-[var(--border-hairline)] hover:bg-[var(--surface-hover)] text-sm font-medium text-[var(--text-primary)] flex items-center gap-1.5 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> {t.previous}
            </button>

            <button
              onClick={() => onToggleMastered(currentCard.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                isMastered
                  ? "bg-[var(--g-green)] text-[var(--g-on-primary)]"
                  : "bg-[var(--g-blue-bg)] text-[var(--g-blue-text)] hover:bg-[var(--g-blue)] hover:text-[var(--g-on-primary)]"
              }`}
            >
              {isMastered ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> {t.masteredUndo}
                </>
              ) : (
                <>
                  <Clock className="w-4 h-4" /> {t.markMastered}
                </>
              )}
            </button>

            <button
              onClick={handleNext}
              className="px-4 py-2.5 rounded-full bg-[var(--g-blue)] hover:bg-[var(--g-blue-hover)] text-[var(--g-on-primary)] text-sm font-medium flex items-center gap-1.5 cursor-pointer"
            >
              {t.next} <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

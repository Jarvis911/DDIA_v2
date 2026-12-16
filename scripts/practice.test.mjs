import test from "node:test";
import assert from "node:assert/strict";
import { practice } from "../src/data/applicationQuiz.ts";
import { foundationWords } from "../src/data/foundationWords.ts";
import { foundations } from "../src/data/foundations.ts";
import {
  CHAPTER_1_LESSONS,
  CHAPTER_1_FLASHCARDS,
} from "../src/data/chapter1.ts";
import { chapter2 } from "../src/data/chapter2.ts";
import { chapter3 } from "../src/data/chapter3.ts";

test("all 90 glossary entries point to their reading, with a Vietnamese explanation", () => {
  const words = Object.values(foundationWords);
  assert.equal(words.length, 90);
  for (const w of words)
    assert.ok(foundations[w.number] && w.meaning && w.definition && w.example);
});
test("new cases cover each lesson, retain answers across languages and preserve old card IDs", () => {
  const ids = new Set(
    [...CHAPTER_1_FLASHCARDS, ...chapter2.en.cards, ...chapter3.en.cards].map(
      (c) => c.id,
    ),
  );
  let added = 0;
  for (const lessons of [
    CHAPTER_1_LESSONS,
    chapter2.en.lessons,
    chapter3.en.lessons,
  ]) {
    const en = practice(lessons, "en"),
      vi = practice(lessons, "vi");
    assert.equal(en.questions.length, 8);
    for (const l of lessons) {
      assert.ok(en.questions.some((q) => q.lessonId === l.id));
      assert.ok(en.cards.some((c) => c.lessonId === l.id));
    }
    for (const [i, q] of en.questions.entries()) {
      const v = vi.questions[i];
      assert.equal(q.id, v.id);
      assert.equal(q.correctIndex, v.correctIndex);
      assert.notEqual(q.explanation, v.explanation);
      for (const question of [q, v]) {
        assert.equal(new Set(question.options).size, 3);
        assert.ok(question.options[question.correctIndex]);
      }
    }
    for (const card of en.cards) {
      assert.ok(!ids.has(card.id) && card.front.includes("_____"));
      ids.add(card.id);
      added++;
    }
  }
  assert.equal(added, 40);
  assert.ok(ids.size + 88 <= 200);
});

// Run with Node.js 24: node --test scripts/chapter2.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { chapter2 } from "../src/data/chapter2.ts";
import {
  CHAPTER_1_LESSONS,
  CHAPTER_1_FLASHCARDS,
} from "../src/data/chapter1.ts";

const ids = (items) => items.map((item) => item.id);

test("changing language preserves the lesson, card order and selected answers", () => {
  const { en, vi } = chapter2;
  for (const key of ["lessons", "cards", "questions"]) {
    assert.deepEqual(ids(en[key]), ids(vi[key]));
  }
  const answerKey = (q) => [q.lessonId, q.correctIndex, q.options.length];
  assert.deepEqual(en.questions.map(answerKey), vi.questions.map(answerKey));
});

test("chapter progress IDs are unique and every exercise links to a lesson", () => {
  const { lessons, cards, questions } = chapter2.en;
  for (const items of [
    [...CHAPTER_1_LESSONS, ...lessons],
    [...CHAPTER_1_FLASHCARDS, ...cards],
    questions,
  ]) {
    assert.equal(new Set(ids(items)).size, items.length);
  }
  assert.equal(questions.length, 8);
  for (const q of questions) assert.ok(q.options[q.correctIndex]);
  for (const items of [cards, questions]) {
    assert.deepEqual(
      new Set(items.map((item) => item.lessonId)),
      new Set(ids(lessons)),
    );
  }
});

import assert from "node:assert/strict";
import test from "node:test";
import { chapter3 } from "../src/data/chapter3.ts";
import { chapter2 } from "../src/data/chapter2.ts";
import { CHAPTER_1_LESSONS, CHAPTER_1_FLASHCARDS } from "../src/data/chapter1.ts";
import { terms } from "../src/data/terms.ts";

test("chapter 3 preserves identities, review links and answers across languages", () => {
  const { en, vi } = chapter3;
  for (const key of ["lessons", "cards", "questions"]) {
    const ids = rows => rows.map(row => [row.id, row.lessonId, row.correctIndex]);
    assert.deepEqual(ids(en[key]), ids(vi[key]));
    const all = [...en[key], ...chapter2.en[key], ...(key === "lessons" ? CHAPTER_1_LESSONS : key === "cards" ? CHAPTER_1_FLASHCARDS : [])];
    assert.equal(new Set(all.map(row => row.id)).size, all.length);
  }
  for (const {lessons, cards, questions} of [vi, en]) {
    assert.equal(lessons.length, 8);
    assert.equal(questions.length, 8);
    for (const lesson of lessons) {
      assert.equal(cards.filter(c => c.lessonId === lesson.id).length, 2);
      const q = questions.find(row => row.lessonId === lesson.id);
      assert.ok(q.options[q.correctIndex]);
    }
  }
});

test("the chapter 3 deck uses terms from its vocabulary filter", () => {
  const glossary = terms.filter(([c]) => c === 3);
  assert.equal(glossary.length, 20);
  for (const card of chapter3.en.cards) {
    assert.ok(glossary.some(([,word]) => card.id === "c3-" + word));
    assert.match(card.front, /___/);
  }
});

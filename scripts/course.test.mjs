import assert from "node:assert/strict";
import test from "node:test";
import { buildChapter } from "../src/data/course.ts";
import { BOOK_CHAPTERS } from "../src/data/chapter1.ts";
import { terms } from "../src/data/terms.ts";

test("all chapters can be opened", () => {
  assert.equal(BOOK_CHAPTERS.length, 14);
  BOOK_CHAPTERS.forEach((c, i) => assert.ok(c.available && c.number === i + 1));
});
for (let n = 4; n <= 14; n++) {
  test("Bilingual exercises, quiz and vocabulary for chapter " + n, () => {
    const en = buildChapter(n, "en"),
      vi = buildChapter(n, "vi");
    for (const key of ["lessons", "cards", "questions"]) {
      const keys = (rows) =>
        rows.map((r) => [r.id, r.lessonId, r.correctIndex]);
      assert.deepEqual(keys(en[key]), keys(vi[key]));
      assert.equal(
        new Set(en[key].map((r) => r.id)).size,
        key === "lessons" ? 4 : 8,
      );
    }
    for (const { lessons, cards, questions } of [en, vi]) {
      for (const l of lessons) {
        assert.ok(l.workedResult && l.oneLineTakeaway);
        assert.equal(
          cards.filter((c) => c.lessonId === l.id && c.front.includes("_____"))
            .length,
          2,
        );
        assert.equal(questions.filter((q) => q.lessonId === l.id).length, 2);
      }
      for (const q of questions) {
        assert.ok(q.options[q.correctIndex] && q.explanation);
        assert.equal(new Set(q.options).size, q.options.length);
      }
      assert.deepEqual(
        lessons.flatMap((l) => l.coreConcepts.map((c) => c.name)),
        terms.filter(([c]) => c === n).map((t) => t[1]),
      );
    }
  });
}

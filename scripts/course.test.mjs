import assert from "node:assert/strict";
import test from "node:test";
import { buildChapter } from "../src/data/course.ts";
import { BOOK_CHAPTERS } from "../src/data/chapter1.ts";
import { foundationWords } from "../src/data/foundationWords.ts";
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
        terms
          .filter(([c, word]) => c === n && !foundationWords[word]?.added)
          .map((t) => t[1]),
      );
    }
  });
}

test("applied quizzes use independent cases with bilingual explanations and section references", () => {
  const prompts = new Set();
  for (let chapter = 4; chapter <= 14; chapter++) {
    const en = buildChapter(chapter, "en"),
      vi = buildChapter(chapter, "vi");
    assert.equal(new Set(en.questions.map((q) => q.scenario)).size, 4);
    for (const [i, lesson] of en.lessons.entries()) {
      const guide = lesson.studyGuide;
      assert.ok(guide.note && guide.note !== vi.lessons[i].studyGuide.note);
      assert.deepEqual(guide.sections, vi.lessons[i].studyGuide.sections);
      assert.ok(guide.sections.length > 0);
      for (const { label, url } of guide.sections) {
        assert.ok(label);
        const ref = new URL(url);
        assert.equal(ref.hostname, "www.oreilly.com");
        assert.ok(
          ref.pathname.endsWith(
            "/9781098119058/ch" + String(chapter).padStart(2, "0") + ".html",
          ),
        );
        assert.ok(ref.hash.length > 1);
      }
      const pair = en.questions.filter((q) => q.lessonId === lesson.id);
      assert.equal(pair[0].scenario, pair[1].scenario);
      assert.notEqual(pair[0].scenario, lesson.realWorldCase.companyContext);
    }
    for (const [i, q] of en.questions.entries()) {
      const other = vi.questions[i];
      assert.equal(q.options.length, 3);
      assert.equal(other.options.length, 3);
      assert.notEqual(q.question, other.question);
      assert.notEqual(q.scenario, other.scenario);
      assert.notEqual(q.explanation, other.explanation);
      assert.ok(!prompts.has(q.question));
      prompts.add(q.question);
    }
  }
  assert.equal(prompts.size, 88);
});

test("computed answers match the numeric assumptions of worked cases", () => {
  for (const [chapter, index, expected] of [
    [4, 0, (6 + 18) / 6 + "×"],
    [4, 1, 40 / 4 + " MB/s"],
    [7, 0, String(Math.ceil(8000 / 3000))],
    [7, 4, String(40 / 5)],
    [9, 2, 109 - 8 + "–" + (100 + 8) + " ms"],
    [10, 3, String(Math.max(2, 101) + 1)],
    [11, 4, 10 * 50 + " MB"],
    [12, 0, String(99 - 70 + 1)],
    [13, 1, 60 / (40 - 30) + " s"],
    [14, 6, 200 * 4 - 500 + " more hours"],
  ]) {
    const q = buildChapter(chapter, "en").questions[index];
    assert.equal(q.options[q.correctIndex], expected, q.question);
  }
});

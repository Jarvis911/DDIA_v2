import assert from "node:assert/strict";
import test from "node:test";
import { terms, schedule } from "../src/data/terms.ts";

test("every technical term has a unique key and a usable cloze sentence", () => {
  assert.equal(new Set(terms.map((row) => row[1])).size, terms.length);
  for (const [chapter, word, translation, definition, example] of terms) {
    assert.ok(chapter >= 1 && chapter <= 14);
    assert.ok(translation && definition);
    assert.equal(example.toLowerCase().split(word.toLowerCase()).length, 2, word);
  }
});

test("successful recalls space reviews, a lapse restarts after ten minutes", () => {
  let level = 0;
  const now = 123456789;
  for (const days of [1, 3, 7, 14, 30, 60, 60]) {
    const result = schedule(level, true, now);
    assert.equal(result.due - now, days * 86400000);
    level = result.level;
  }
  assert.deepEqual(schedule(level, false, now), {
    due: now + 600000,
    level: 0,
  });
});

import test from "node:test";
import assert from "node:assert/strict";
import { CHAPTER_1_LESSONS } from "../src/data/chapter1.ts";
import { chapter2 } from "../src/data/chapter2.ts";
import { chapter3 } from "../src/data/chapter3.ts";
import { fieldNotes } from "../src/data/fieldNotes.ts";

test("one illustrated case per foundation lesson with bilingual guidance", () => {
  const lessons = [...CHAPTER_1_LESSONS, ...chapter2.en.lessons, ...chapter3.en.lessons];
  assert.deepEqual(Object.keys(fieldNotes), lessons.map(l => l.number));
  for (const {number} of lessons) {
    const note = fieldNotes[number];
    assert.match(note.page, /^\d+–\d+/);
    assert.equal(new Set(note.nodes).size, 3);
    for (const [en, vi] of [note.title, note.prompt, note.answer]) {
      assert.ok(en && vi && en !== vi);
    }
  }
});

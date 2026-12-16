import type { Lesson, Flashcard, QuizQuestion } from "./chapter1";
import { units } from "./units.ts";

export function buildChapter(chapter: number, lang: "en" | "vi") {
  const vi = lang === "vi",
    k = vi ? 1 : 0;
  const rows = units[chapter];
  const cards: Flashcard[] = [];
  const questions: QuizQuestion[] = [];
  const lessons = rows.map((row, i): Lesson => {
    const id = "c" + chapter + "-" + (i + 1);
    const title = row.title[k];
    const concepts = row.ideas.map(
      ({ word, vi: translation, definition, example }, j) => {
        cards.push({
          id: id + "-term" + j,
          lessonId: id,
          topic: title,
          front: example.replace(new RegExp(word, "i"), "_____"),
          back: word + " · " + definition[k],
          memoryHook: example,
        });
        return {
          name: word,
          tag: translation,
          summary: definition[k],
          concreteExample: example,
        };
      },
    );
    const correctIndex = (chapter + i * 3 + Math.floor(i / 2)) % 2;
    const options = [row.bad[k]];
    options.splice(correctIndex, 0, row.good[k]);
    questions.push({
      id: id + "-case",
      lessonId: id,
      scenario: row.question[k],
      question: vi ? "Bạn chọn cách nào?" : "Which approach fits?",
      options,
      correctIndex,
      explanation: row.reason[k],
    });
    const j = (i + chapter) % 2;
    const term = row.ideas[j];
    const position = (chapter + i * 2) % 3;
    const choices = [
      row.ideas[1 - j].word,
      rows[(i + 1) % rows.length].ideas[j].word,
    ];
    choices.splice(position, 0, term.word);
    questions.push({
      id: id + "-word",
      lessonId: id,
      scenario: term.definition[k],
      question: vi
        ? "Thuật ngữ nào khớp với mô tả này?"
        : "Which term matches this definition?",
      options: choices,
      correctIndex: position,
      explanation: term.example,
    });
    return {
      id,
      number: chapter + "." + (i + 1),
      title,
      shortTitle: title,
      readTime: vi ? "2 phút" : "2 min",
      accent: "blue",
      oneLineTakeaway: row.takeaway[k],
      tldr: concepts.map(
        (c) => c.name + (vi ? " (" + c.tag + ")" : "") + " — " + c.summary,
      ),
      coreConcepts: concepts,
      diagramId: "exercise",
      workedResult: row.result[k],
      everydayAnalogy: {
        title: vi ? "Ví dụ thực hành" : "Worked example",
        emoji: "",
        story: row.setup[k],
        mappings: [],
      },
      realWorldCase: {
        companyContext: row.question[k],
        goodChoice: row.good[k],
        badChoice: row.bad[k],
        whyItWorks: row.reason[k],
      },
      commonPitfall: { title: row.bad[k], explanation: row.reason[k] },
      mustRemember: [
        row.setup[k] + " " + row.result[k],
        row.question[k] + " " + row.good[k] + ". " + row.reason[k],
      ],
    };
  });
  return { lessons, cards, questions };
}

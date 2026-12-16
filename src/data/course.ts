import type { Lesson, Flashcard, QuizQuestion } from "./chapter1";
import { cases, furtherReading } from "./cases.ts";
import { units } from "./units.ts";

export function chapterUrl(chapter: number) {
  return (
    "https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/ch" +
    String(chapter).padStart(2, "0") +
    ".html"
  );
}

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
    const number = chapter + "." + (i + 1);
    const study = cases[number];
    const sections = study.sections.map(({ fragment, title }) => ({
      label: title,
      url: chapterUrl(chapter) + "#" + fragment,
    }));
    study.questions.forEach((q, index) => {
      questions.push({
        id: id + "-applied-" + index,
        lessonId: id,
        scenario: study.scenario[k],
        question: q.prompt[k],
        options: q.choices.map((choice) => choice[k]),
        correctIndex: q.correctIndex,
        explanation: q.explanation[k],
      });
    });
    return {
      id,
      number,
      studyGuide: {
        note: study.note[k],
        sections,
        furtherReading: furtherReading[chapter],
      },
      title,
      shortTitle: title,
      readTime: vi ? "3 phút" : "3 min",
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

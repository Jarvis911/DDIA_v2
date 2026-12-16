import { foundationWords } from "./foundationWords.ts";
import { units } from "./units.ts";
export const terms = [
  ...Object.entries(foundationWords)
    .map(
      ([word, w]) =>
        [
          Number(w.number.split(".")[0]),
          word,
          w.translation,
          w.definition,
          w.example,
        ] as const,
    )
    .sort((a, b) => a[0] - b[0]),
  ...Object.entries(units)
    .filter(([chapter]) => Number(chapter) > 4)
    .flatMap(([chapter, rows]) =>
      rows.flatMap((row) =>
        row.ideas.map(
          (term) =>
            [
              Number(chapter),
              term.word,
              term.vi,
              term.definition[0],
              term.example,
            ] as const,
        ),
      ),
    ),
] as const;

export type Review = { due: number; level: number };
export function schedule(
  level: number,
  recalled: boolean,
  now: number,
): Review {
  const days = [1, 3, 7, 14, 30, 60];
  const index = Math.min(level, days.length - 1);
  return recalled
    ? { level: index + 1, due: now + days[index] * 86400000 }
    : { level: 0, due: now + 600000 };
}

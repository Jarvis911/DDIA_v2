import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { ensureProgressTable, getPool } from "@/lib/db";

export interface AccountProgressPayload {
  completedLessons: string[];
  masteredCards: string[];
  chapter2Score: number | null;
  chapter3Score: number | null;
  chapterScores: Record<string, number>;
  bestQuizScore: number | null;
  preferredLang?: "en" | "vi";
}

function sanitizeStringArray(input: unknown): string[] {
  if (!Array.isArray(input)) return [];
  return Array.from(
    new Set(
      input.filter(
        (item): item is string => typeof item === "string" && item.length <= 64,
      ),
    ),
  ).slice(0, 200);
}

function sanitizeScore(input: unknown, maximum = 100): number | null {
  if (typeof input !== "number" || !Number.isFinite(input)) return null;
  const rounded = Math.round(input);
  if (rounded < 0 || rounded > maximum) return null;
  return rounded;
}

export async function GET() {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await ensureProgressTable();
    const pool = getPool();
    const { rows } = await pool.query<{
      completed_lessons: string[];
      mastered_cards: string[];
      best_quiz_score: number | null;
      chapter2_score: number | null;
      chapter3_score: number | null;
      chapter_scores: Record<string, number>;
      preferred_lang: "en" | "vi";
      updated_at: string;
    }>(
      `SELECT completed_lessons, mastered_cards, best_quiz_score, chapter2_score, chapter3_score, chapter_scores, preferred_lang, updated_at
       FROM user_progress
       WHERE user_id = $1`,
      [session.user.id],
    );

    if (rows.length === 0) {
      return NextResponse.json({
        exists: false,
        progress: {
          completedLessons: [],
          masteredCards: [],
          bestQuizScore: null,
          chapter2Score: null,
          chapter3Score: null,
          chapterScores: {},
          preferredLang: "en",
        },
        updatedAt: null,
      });
    }

    const row = rows[0];
    return NextResponse.json({
      exists: true,
      progress: {
        completedLessons: sanitizeStringArray(row.completed_lessons),
        masteredCards: sanitizeStringArray(row.mastered_cards),
        bestQuizScore: row.best_quiz_score,
        chapter2Score: row.chapter2_score,
        chapter3Score: row.chapter3_score,
        chapterScores: row.chapter_scores,
        preferredLang: row.preferred_lang === "vi" ? "vi" : "en",
      },
      updatedAt: row.updated_at,
    });
  } catch (err) {
    console.error("GET /api/progress error:", err);
    return NextResponse.json(
      { error: "Failed to load account progress" },
      { status: 500 },
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as Partial<AccountProgressPayload> & {
      merge?: boolean;
    };

    const incomingLessons = sanitizeStringArray(body.completedLessons);
    const incomingCards = sanitizeStringArray(body.masteredCards);
    const incomingScore = sanitizeScore(body.bestQuizScore);
    const chapter2Score = sanitizeScore(body.chapter2Score, 8);
    const chapter3Score = sanitizeScore(body.chapter3Score, 8);
    const scores: Record<string, number> = {};
    for (let chapter = 4; chapter <= 14; chapter++) {
      const score = sanitizeScore(body.chapterScores?.[chapter], 8);
      if (score !== null) scores[chapter] = score;
    }
    const incomingLang = body.preferredLang === "vi" ? "vi" : "en";

    await ensureProgressTable();
    const pool = getPool();

    let finalLessons = incomingLessons;
    let finalCards = incomingCards;
    let finalScore = incomingScore;

    if (body.merge) {
      const existing = await pool.query<{
        completed_lessons: string[];
        mastered_cards: string[];
        best_quiz_score: number | null;
      }>(
        `SELECT completed_lessons, mastered_cards, best_quiz_score
         FROM user_progress
         WHERE user_id = $1`,
        [session.user.id],
      );

      if (existing.rows.length > 0) {
        const prev = existing.rows[0];
        finalLessons = Array.from(
          new Set([
            ...sanitizeStringArray(prev.completed_lessons),
            ...incomingLessons,
          ]),
        );
        finalCards = Array.from(
          new Set([
            ...sanitizeStringArray(prev.mastered_cards),
            ...incomingCards,
          ]),
        );
        const prevScore = prev.best_quiz_score;
        if (prevScore === null) {
          finalScore = incomingScore;
        } else if (incomingScore === null) {
          finalScore = prevScore;
        } else {
          finalScore = Math.max(prevScore, incomingScore);
        }
      }
    }

    const { rows } = await pool.query<{
      updated_at: string;
      chapter2_score: number | null;
      chapter3_score: number | null;
      chapter_scores: Record<string, number>;
    }>(
      `INSERT INTO user_progress (
         user_id, completed_lessons, mastered_cards, best_quiz_score, chapter2_score, chapter3_score, chapter_scores, preferred_lang, updated_at
       )
       VALUES ($1, $2::jsonb, $3::jsonb, $4, $5, $6, $7::jsonb, $8, NOW())
       ON CONFLICT (user_id) DO UPDATE SET
         completed_lessons = EXCLUDED.completed_lessons,
         mastered_cards = EXCLUDED.mastered_cards,
         best_quiz_score = EXCLUDED.best_quiz_score,
         chapter2_score = GREATEST(user_progress.chapter2_score, EXCLUDED.chapter2_score),
         chapter3_score = GREATEST(user_progress.chapter3_score, EXCLUDED.chapter3_score),
         chapter_scores = user_progress.chapter_scores || (
           SELECT COALESCE(jsonb_object_agg(key, GREATEST(value::int,(user_progress.chapter_scores->>key)::int)), '{}'::jsonb)
           FROM jsonb_each_text(EXCLUDED.chapter_scores)
         ),
         preferred_lang = EXCLUDED.preferred_lang,
         updated_at = NOW()
       RETURNING updated_at, chapter2_score, chapter3_score, chapter_scores`,
      [
        session.user.id,
        JSON.stringify(finalLessons),
        JSON.stringify(finalCards),
        finalScore,
        chapter2Score,
        chapter3Score,
        JSON.stringify(scores),
        incomingLang,
      ],
    );

    return NextResponse.json({
      ok: true,
      progress: {
        completedLessons: finalLessons,
        masteredCards: finalCards,
        bestQuizScore: finalScore,
        chapter2Score: rows[0].chapter2_score,
        chapter3Score: rows[0].chapter3_score,
        chapterScores: rows[0].chapter_scores,
        preferredLang: incomingLang,
      },
      updatedAt: rows[0]?.updated_at ?? new Date().toISOString(),
    });
  } catch (err) {
    console.error("PUT /api/progress error:", err);
    return NextResponse.json(
      { error: "Failed to save account progress" },
      { status: 500 },
    );
  }
}

import { Pool } from "pg";
import { attachDatabasePool } from "@vercel/functions";

let _pool: Pool | null = null;
let _progressTableReady: Promise<void> | null = null;

export function getPool(): Pool {
  if (!_pool) {
    _pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 10,
    });
    attachDatabasePool(_pool);
  }
  return _pool;
}

export function ensureProgressTable(): Promise<void> {
  if (!_progressTableReady) {
    const pool = getPool();
    _progressTableReady = pool
      .query(`
        CREATE TABLE IF NOT EXISTS user_progress (
          user_id TEXT PRIMARY KEY,
          completed_lessons JSONB NOT NULL DEFAULT '[]'::jsonb,
          mastered_cards JSONB NOT NULL DEFAULT '[]'::jsonb,
          best_quiz_score INTEGER,
          preferred_lang TEXT NOT NULL DEFAULT 'en',
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        ALTER TABLE user_progress ADD COLUMN IF NOT EXISTS chapter2_score INTEGER;
        ALTER TABLE user_progress ADD COLUMN IF NOT EXISTS chapter3_score INTEGER;
        ALTER TABLE user_progress ADD COLUMN IF NOT EXISTS chapter_scores JSONB NOT NULL DEFAULT '{}'::jsonb;
      `)
      .then(() => undefined)
      .catch((err) => {
        _progressTableReady = null;
        throw err;
      });
  }
  return _progressTableReady;
}

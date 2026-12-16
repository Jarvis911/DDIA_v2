import fs from "node:fs";
import path from "node:path";
import pg from "pg";
import { getMigrations } from "better-auth/db/migration";

// Load .env.local if DATABASE_URL isn't already in process.env
if (!process.env.DATABASE_URL) {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
      const match = line.match(/^([A-Za-z0-9_]+)=(.*)$/);
      if (match) {
        const [, key, rawVal] = match;
        if (!process.env[key]) {
          process.env[key] = rawVal.trim().replace(/^"(.*)"$/, "$1");
        }
      }
    }
  }
}

if (!process.env.DATABASE_URL) {
  console.error("Missing DATABASE_URL. Set it in .env.local or environment.");
  process.exit(1);
}

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

try {
  const { toBeCreated, toBeAdded, runMigrations } = await getMigrations({
    database: pool,
    emailAndPassword: { enabled: true },
  });

  console.log(
    "Better Auth migrations — create:",
    toBeCreated.map((t) => t.table),
    "alter:",
    toBeAdded.map((t) => t.table)
  );

  await runMigrations();

  await pool.query(`
    CREATE TABLE IF NOT EXISTS user_progress (
      user_id TEXT PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE,
      completed_lessons JSONB NOT NULL DEFAULT '[]'::jsonb,
      mastered_cards JSONB NOT NULL DEFAULT '[]'::jsonb,
      best_quiz_score INTEGER,
      preferred_lang TEXT NOT NULL DEFAULT 'en',
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    ALTER TABLE user_progress ADD COLUMN IF NOT EXISTS chapter2_score INTEGER;
    ALTER TABLE user_progress ADD COLUMN IF NOT EXISTS chapter3_score INTEGER;
        ALTER TABLE user_progress ADD COLUMN IF NOT EXISTS chapter_scores JSONB NOT NULL DEFAULT '{}'::jsonb;
  `);

  const tables = await pool.query(
    "SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename"
  );
  console.log(
    "Verified Neon Postgres tables:",
    tables.rows.map((r) => r.tablename)
  );
} finally {
  await pool.end();
}

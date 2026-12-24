import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import type { Course } from './content.ts';

/** One small async interface over SQLite (local) and Postgres (online). SQL uses `?` and only what both accept. */
export interface Db {
  all(sql: string, ...a: any[]): Promise<any[]>;
  tx<T>(f: (d: Db) => Promise<T>): Promise<T>;
}
/** The part of `pg.Pool` that is needed here. */
interface Client { query(sql: string, a?: any[]): Promise<{ rows: any[] }> }
export interface Pool extends Client { connect(): Promise<Client & { release(): void }> }

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, name TEXT, pass_hash TEXT, created_at INTEGER NOT NULL) STRICT;
  CREATE UNIQUE INDEX IF NOT EXISTS users_name ON users(lower(name));
  CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users ON DELETE CASCADE, expires_at INTEGER NOT NULL) STRICT;
  CREATE TABLE IF NOT EXISTS tries(name TEXT PRIMARY KEY, n INTEGER NOT NULL, until_at INTEGER NOT NULL) STRICT;
  CREATE TABLE IF NOT EXISTS courses(id TEXT PRIMARY KEY, title TEXT NOT NULL, source TEXT NOT NULL, pos INTEGER NOT NULL) STRICT;
  CREATE TABLE IF NOT EXISTS chapters(course_id TEXT NOT NULL REFERENCES courses, no INTEGER NOT NULL, title TEXT NOT NULL, PRIMARY KEY(course_id, no)) STRICT;
  CREATE TABLE IF NOT EXISTS lessons(id TEXT PRIMARY KEY, course_id TEXT NOT NULL REFERENCES courses, chapter_no INTEGER NOT NULL, pos INTEGER NOT NULL, title TEXT NOT NULL, sections TEXT NOT NULL, minutes INTEGER NOT NULL, ready INTEGER NOT NULL, parts TEXT NOT NULL) STRICT;
  CREATE TABLE IF NOT EXISTS questions(id TEXT PRIMARY KEY, lesson_id TEXT NOT NULL REFERENCES lessons, pos INTEGER NOT NULL, active INTEGER NOT NULL, spec TEXT NOT NULL) STRICT;
  CREATE INDEX IF NOT EXISTS questions_lesson ON questions(lesson_id, pos);
  CREATE TABLE IF NOT EXISTS progress(user_id INTEGER NOT NULL REFERENCES users ON DELETE CASCADE, lesson_id TEXT NOT NULL REFERENCES lessons, read_at INTEGER, best REAL, box INTEGER NOT NULL DEFAULT 0, due_at INTEGER, PRIMARY KEY(user_id, lesson_id)) STRICT;
  CREATE TABLE IF NOT EXISTS tests(id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users ON DELETE CASCADE, scope TEXT NOT NULL, title TEXT NOT NULL, minutes INTEGER NOT NULL, created_at INTEGER NOT NULL, submitted_at INTEGER, score REAL) STRICT;
  CREATE INDEX IF NOT EXISTS tests_user ON tests(user_id, created_at);
  CREATE TABLE IF NOT EXISTS answers(id INTEGER PRIMARY KEY, test_id INTEGER REFERENCES tests ON DELETE CASCADE, user_id INTEGER NOT NULL REFERENCES users ON DELETE CASCADE, question_id TEXT NOT NULL REFERENCES questions, pos INTEGER NOT NULL DEFAULT 0, seed INTEGER NOT NULL, spec TEXT, given TEXT, correct INTEGER, at INTEGER NOT NULL) STRICT;
  CREATE INDEX IF NOT EXISTS answers_user ON answers(user_id, at);
  CREATE INDEX IF NOT EXISTS answers_test ON answers(test_id, pos);
`;
const PG_SCHEMA = SCHEMA.replaceAll('id INTEGER PRIMARY KEY', 'id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY').replaceAll(' INTEGER', ' BIGINT').replaceAll(' REAL', ' DOUBLE PRECISION').replaceAll(') STRICT', ')');

export async function openSqlite(file: string): Promise<Db> {
  const { DatabaseSync } = await import('node:sqlite');
  if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(`PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 3000; ${SCHEMA}`);
  const direct: Db = { all: async (sql, ...a) => db.prepare(sql).all(...a) as any[], tx: (f) => f(direct) };
  // One connection serves every request, so nothing else may run while a transaction is open.
  let lock: Promise<unknown> = Promise.resolve();
  return {
    all: (sql, ...a) => lock.then(() => direct.all(sql, ...a)),
    tx(f) {
      const run = lock.then(async () => {
        db.exec('BEGIN IMMEDIATE');
        try { const r = await f(direct); db.exec('COMMIT'); return r; } catch (e) { db.exec('ROLLBACK'); throw e; }
      });
      lock = run.catch(() => {});
      return run;
    },
  };
}

export function openPostgres(pool: Pool): Db {
  const on = (c: Client) => async (sql: string, ...a: any[]) => { let n = 0; return (await c.query(sql.replace(/\?/g, () => `$${++n}`), a)).rows; };
  return {
    all: on(pool),
    async tx(f) {
      const c = await pool.connect(), d: Db = { all: on(c), tx: (g) => g(d) };
      try {
        await c.query('BEGIN');
        try { const r = await f(d); await c.query('COMMIT'); return r; } catch (e) { await c.query('ROLLBACK'); throw e; }
      } finally { c.release(); }
    },
  };
}
export async function createPostgresSchema(pool: Client) { for (const s of PG_SCHEMA.split(';')) if (s.trim()) await pool.query(s); }

/** Write the lesson files into the database. Rows of removed questions stay for old tests but turn inactive. */
export function sync(db: Db, courses: Course[]) {
  return db.tx(async (d) => {
    const put = async (table: string, key: string, cols: string[], rows: any[][]) => {
      const set = cols.filter((c) => !key.split(',').includes(c)).map((c) => `${c}=excluded.${c}`).join(', ');
      for (let i = 0; i < rows.length; i += 100) {
        const part = rows.slice(i, i + 100);
        await d.all(`INSERT INTO ${table}(${cols}) VALUES ${part.map((r) => `(${r.map(() => '?')})`)} ON CONFLICT(${key}) DO UPDATE SET ${set}`, ...part.flat());
      }
    };
    await d.all('UPDATE questions SET active=0');
    await d.all('UPDATE lessons SET ready=0');
    const lessons = courses.flatMap((x) => x.lessons);
    await put('courses', 'id', ['id', 'title', 'source', 'pos'], courses.map((x, i) => [x.id, x.title, x.source, i]));
    await put('chapters', 'course_id,no', ['course_id', 'no', 'title'], courses.flatMap((x) => x.chapters.map((t, k) => [x.id, k + 1, t])));
    await put('lessons', 'id', ['id', 'course_id', 'chapter_no', 'pos', 'title', 'sections', 'minutes', 'ready', 'parts'], lessons.map((y) => [y.id, y.course, y.chapter, y.pos, y.title, y.sections, y.minutes, +y.ready, JSON.stringify(y.parts)]));
    await put('questions', 'id', ['id', 'lesson_id', 'pos', 'active', 'spec'], lessons.flatMap((y) => y.questions.map((s, k) => [`${y.id}#${k + 1}`, y.id, k + 1, 1, JSON.stringify(s)])));
  });
}

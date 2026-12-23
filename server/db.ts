import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type { Course } from './content.ts';

export function openDb(file: string, courses: Course[]) {
  if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(`
    PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 3000;
    CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, name TEXT UNIQUE COLLATE NOCASE, pass_hash TEXT, created_at INTEGER NOT NULL) STRICT;
    CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users ON DELETE CASCADE, expires_at INTEGER NOT NULL) STRICT;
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
  `);
  tx(db, () => {
    const c = db.prepare('INSERT INTO courses VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET title=excluded.title, source=excluded.source, pos=excluded.pos');
    const h = db.prepare('INSERT INTO chapters VALUES(?,?,?) ON CONFLICT DO UPDATE SET title=excluded.title');
    const l = db.prepare(`INSERT INTO lessons VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET course_id=excluded.course_id, chapter_no=excluded.chapter_no,
      pos=excluded.pos, title=excluded.title, sections=excluded.sections, minutes=excluded.minutes, ready=excluded.ready, parts=excluded.parts`);
    const q = db.prepare('INSERT INTO questions VALUES(?,?,?,1,?) ON CONFLICT(id) DO UPDATE SET pos=excluded.pos, active=1, spec=excluded.spec');
    db.exec('UPDATE questions SET active=0; UPDATE lessons SET ready=0');
    courses.forEach((x, i) => {
      c.run(x.id, x.title, x.source, i);
      x.chapters.forEach((t, k) => h.run(x.id, k + 1, t));
      for (const y of x.lessons) {
        l.run(y.id, x.id, y.chapter, y.pos, y.title, y.sections, y.minutes, +y.ready, JSON.stringify(y.parts));
        y.questions.forEach((s, k) => q.run(`${y.id}#${k + 1}`, y.id, k + 1, JSON.stringify(s)));
      }
    });
  });
  return db;
}

export function tx<T>(db: DatabaseSync, f: () => T): T {
  db.exec('BEGIN IMMEDIATE');
  try { const r = f(); db.exec('COMMIT'); return r; } catch (e) { db.exec('ROLLBACK'); throw e; }
}

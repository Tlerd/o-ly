import { createHash, randomBytes, randomInt, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { Hono } from 'hono';
import { deleteCookie, getCookie, setCookie } from 'hono/cookie';
import type { Db } from './db.ts';
import { grade, show, type Spec } from './quiz.ts';

const DAY = 86_400_000, COOKIE = 'oly', MONTHS6 = 180 * DAY;
const BOX_DAYS = [1, 3, 7, 14, 30];
const derive = promisify(scrypt) as (p: string, s: Buffer, n: number) => Promise<Buffer>;
const sha = (s: string) => createHash('sha256').update(s).digest('hex');
const seedNow = () => randomInt(1, 2 ** 31);

class Bad extends Error { status: 400 | 401 | 404 | 409 | 429; constructor(status: Bad['status'], message: string) { super(message); this.status = status; } }

export function createApp(db: Db, now: () => number = Date.now) {
  const app = new Hono<{ Variables: { user: number } }>();
  const all = db.all, one = async (sql: string, ...a: any[]) => (await all(sql, ...a))[0];

  const startSession = async (c: any, user: number) => {
    const token = randomBytes(32).toString('base64url');
    await all('INSERT INTO sessions(token_hash, user_id, expires_at) VALUES(?,?,?)', sha(token), user, now() + MONTHS6);
    setCookie(c, COOKIE, token, { httpOnly: true, sameSite: 'Lax', path: '/', maxAge: MONTHS6 / 1000, secure: (c.req.header('x-forwarded-proto') ?? new URL(c.req.url).protocol).startsWith('https') });
  };
  const endSession = async (c: any) => { const t = getCookie(c, COOKIE); if (t) await all('DELETE FROM sessions WHERE token_hash=?', sha(t)); deleteCookie(c, COOKIE, { path: '/' }); };
  const body = async (c: any) => { try { const b = await c.req.json(); if (b && typeof b === 'object') return b; } catch {} throw new Bad(400, 'Dữ liệu gửi lên không hợp lệ.'); };
  const credentials = (b: any) => {
    const name = String(b.name ?? '').trim(), password = String(b.password ?? '');
    if (!/^[\p{L}\p{N}_. -]{2,30}$/u.test(name)) throw new Bad(400, 'Tên cần 2 đến 30 ký tự: chữ, số, dấu cách, chấm hoặc gạch.');
    if (password.length < 8 || password.length > 200) throw new Bad(400, 'Mật khẩu cần ít nhất 8 ký tự.');
    return { name, password };
  };
  const me = async (id: number): Promise<{ name: string | null }> => ({ name: (id && (await one('SELECT name FROM users WHERE id=?', id))?.name) || null });

  app.onError((e, c) => {
    if (e instanceof Bad) return c.json({ error: e.message }, e.status);
    console.error(e);
    return c.json({ error: 'Máy chủ gặp lỗi. Hãy thử lại.' }, 500);
  });

  // A visitor gets a guest profile on the first write; user 0 has no rows, so reading alone (bots too) stores nothing.
  // Cross-site writes are refused by the JSON content type and SameSite cookie.
  app.use('/api/*', async (c, next) => {
    const post = c.req.method === 'POST';
    if (post && !c.req.header('content-type')?.startsWith('application/json')) throw new Bad(400, 'Cần gửi JSON.');
    const t = getCookie(c, COOKIE);
    let user: number = (t && (await one('SELECT user_id FROM sessions WHERE token_hash=? AND expires_at>?', sha(t), now()))?.user_id) || 0;
    if (!user && post && !['/api/login', '/api/logout'].includes(c.req.path)) {
      user = Number((await one('INSERT INTO users(created_at) VALUES(?) RETURNING id', now())).id);
      await startSession(c, user);
    }
    c.set('user', user);
    await next();
  });

  app.get('/api/me', async (c) => c.json(await me(c.get('user'))));
  app.post('/api/register', async (c) => {
    const { name, password } = credentials(await body(c)), id = c.get('user');
    if ((await me(id)).name) throw new Bad(409, 'Hồ sơ này đã có tên. Hãy đăng xuất trước.');
    const salt = randomBytes(16), hash = `${salt.toString('hex')}:${(await derive(password, salt, 32)).toString('hex')}`;
    if (await one('SELECT id FROM users WHERE lower(name)=lower(?)', name)) throw new Bad(409, 'Tên này đã có người dùng.');
    await all('UPDATE users SET name=?, pass_hash=? WHERE id=?', name, hash, id);
    return c.json({ name });
  });
  app.post('/api/login', async (c) => {
    const { name, password } = credentials(await body(c)), key = name.toLowerCase(), t = await one('SELECT n FROM tries WHERE name=? AND until_at>?', key, now());
    if (t && t.n >= 5) throw new Bad(429, 'Sai quá nhiều lần. Hãy đợi 5 phút.');
    const u = await one('SELECT id, name, pass_hash FROM users WHERE lower(name)=lower(?)', name);
    const [salt, want] = (u?.pass_hash ?? `${'00'.repeat(16)}:${'00'.repeat(32)}`).split(':').map((x: string) => Buffer.from(x, 'hex'));
    const ok = timingSafeEqual(await derive(password, salt, 32), want);
    if (!u || !ok) {
      await all('DELETE FROM tries WHERE until_at<=?', now());
      await all('INSERT INTO tries(name, n, until_at) VALUES(?,1,?) ON CONFLICT(name) DO UPDATE SET n=tries.n+1, until_at=excluded.until_at', key, now() + 300_000);
      throw new Bad(401, 'Tên hoặc mật khẩu không đúng.');
    }
    await all('DELETE FROM tries WHERE name=?', key); await adopt(c.get('user'), u.id); await endSession(c); await startSession(c, u.id);
    return c.json({ name: u.name });
  });
  /** Give the work of a guest to an account, then remove the empty guest profile. A named profile is never merged. */
  const adopt = (guest: number, account: number) => db.tx(async (d) => {
    if (!(await d.all('SELECT id FROM users WHERE id=? AND name IS NULL', guest)).length) return;
    for (const table of ['tests', 'answers']) await d.all(`UPDATE ${table} SET user_id=? WHERE user_id=?`, account, guest);
    const rows = (user: number) => d.all('SELECT lesson_id, read_at, best, box, due_at FROM progress WHERE user_id=?', user);
    const mine = new Map((await rows(account)).map((p) => [p.lesson_id, p]));
    const top = (x: number | null, y: number | null) => (x == null ? y : y == null ? x : Math.max(x, y));
    const reviewed = (p: any) => (p.due_at == null ? -1 : p.due_at - BOX_DAYS[p.box - 1] * DAY);
    for (const g of await rows(guest)) {
      const p = mine.get(g.lesson_id) ?? g, last = reviewed(g) > reviewed(p) ? g : p; // the latest test sets the review date
      await d.all(`INSERT INTO progress(user_id, lesson_id, read_at, best, box, due_at) VALUES(?,?,?,?,?,?)
        ON CONFLICT(user_id, lesson_id) DO UPDATE SET read_at=excluded.read_at, best=excluded.best, box=excluded.box, due_at=excluded.due_at`, account, g.lesson_id, top(p.read_at, g.read_at), top(p.best, g.best), last.box, last.due_at);
    }
    await d.all('DELETE FROM users WHERE id=?', guest);
  });
  app.post('/api/logout', async (c) => { await endSession(c); return c.json({ name: null }); });

  app.get('/api/courses', async (c) => {
    const [lessons, chapters, courses] = await Promise.all([
      all(`SELECT l.id, l.course_id AS course, l.chapter_no AS chapter, l.pos, l.title, l.sections, l.minutes, l.ready, p.read_at AS "readAt", p.best, p.due_at AS "dueAt"
        FROM lessons l LEFT JOIN progress p ON p.lesson_id=l.id AND p.user_id=? ORDER BY l.pos`, c.get('user')),
      all('SELECT * FROM chapters ORDER BY no'), all('SELECT id, title, source FROM courses ORDER BY pos'),
    ]);
    return c.json(courses.map((x) => ({ ...x, chapters: chapters.filter((h) => h.course_id === x.id)
      .map((h) => ({ no: h.no, title: h.title, lessons: lessons.filter((l) => l.course === x.id && l.chapter === h.no) })).filter((h) => h.lessons.length) })));
  });

  const lesson = async (c: any) => {
    const l = await one('SELECT * FROM lessons WHERE id=? AND ready=1', `${c.req.param('course')}/${c.req.param('slug')}`);
    if (!l) throw new Bad(404, 'Bài này chưa có.');
    return l;
  };
  const touch = (d: Db, user: number, id: string) => d.all('INSERT INTO progress(user_id, lesson_id) VALUES(?,?) ON CONFLICT DO NOTHING', user, id);

  app.get('/api/lessons/:course/:slug', async (c) => {
    const l = await lesson(c), near = (op: string, dir: string) => one(`SELECT id, title FROM lessons WHERE course_id=? AND ready=1 AND pos${op}? ORDER BY pos ${dir} LIMIT 1`, l.course_id, l.pos);
    const [prev, next, p] = await Promise.all([near('<', 'DESC'), near('>', 'ASC'), one('SELECT read_at AS "readAt", best, due_at AS "dueAt" FROM progress WHERE user_id=? AND lesson_id=?', c.get('user'), l.id)]);
    return c.json({ id: l.id, course: l.course_id, chapter: l.chapter_no, title: l.title, sections: l.sections, minutes: l.minutes, parts: JSON.parse(l.parts), prev: prev ?? null, next: next ?? null, progress: p ?? null });
  });
  app.post('/api/lessons/:course/:slug/read', async (c) => {
    const l = await lesson(c); await touch(db, c.get('user'), l.id);
    await all('UPDATE progress SET read_at=? WHERE user_id=? AND lesson_id=?', now(), c.get('user'), l.id);
    return c.json({ ok: true });
  });
  app.get('/api/lessons/:course/:slug/practice', async (c) => {
    const l = await lesson(c);
    return c.json((await all('SELECT id, spec FROM questions WHERE lesson_id=? AND active=1 ORDER BY pos', l.id)).map((q) => { const seed = seedNow(); return { id: q.id, seed, ...show(JSON.parse(q.spec), seed) }; }));
  });

  const question = async (id: unknown): Promise<Spec> => {
    const q = await one('SELECT spec FROM questions WHERE id=? AND active=1', text(id));
    if (!q) throw new Bad(404, 'Không tìm thấy câu hỏi.');
    return JSON.parse(q.spec);
  };
  const text = (x: unknown) => String(x ?? '').replaceAll('\0', '');
  const seedOf = (x: unknown) => { if (!Number.isInteger(x) || (x as number) < 0 || (x as number) > 2 ** 32) throw new Bad(400, 'Mã đề không hợp lệ.'); return x as number; };
  const givenOf = (x: unknown) => (Array.isArray(x) ? x.slice(0, 10).map((s) => text(s).slice(0, 100)) : []);

  app.get('/api/question', async (c) => { const seed = seedNow(), id = c.req.query('id'); return c.json({ id, seed, ...show(await question(id), seed) }); });
  app.get('/api/hint', async (c) => c.json({ know: grade(await question(c.req.query('id')), seedOf(Number(c.req.query('seed'))), []).know }));
  app.post('/api/check', async (c) => {
    const b = await body(c), given = givenOf(b.given), g = grade(await question(b.id), seedOf(b.seed), given);
    await all('INSERT INTO answers(user_id, question_id, seed, given, correct, at) VALUES(?,?,?,?,?,?)', c.get('user'), String(b.id), b.seed, JSON.stringify(given), +g.correct, now());
    return c.json(g);
  });

  app.post('/api/tests', async (c) => {
    const b = await body(c), scope = text(b.scope), n = Math.min(30, Math.max(3, Math.trunc(Number(b.count)) || 10));
    const [course, chapter] = scope.split(':'), isLesson = scope.includes('/');
    const pool = isLesson ? await all('SELECT id, lesson_id, spec FROM questions WHERE lesson_id=? AND active=1', scope)
      : await all(`SELECT q.id, q.lesson_id, q.spec FROM questions q JOIN lessons l ON l.id=q.lesson_id WHERE l.course_id=? AND q.active=1 AND l.ready=1 ${chapter ? 'AND l.chapter_no=?' : ''}`, course, ...(chapter ? [Number(chapter)] : []));
    if (!pool.length) throw new Bad(404, 'Phần này chưa có câu hỏi.');
    const place = (await (isLesson ? one('SELECT title FROM lessons WHERE id=?', scope) : chapter ? one('SELECT title FROM chapters WHERE course_id=? AND no=?', course, Number(chapter)) : one('SELECT title FROM courses WHERE id=?', course))).title;
    // Deal lessons round-robin so that a test covers its whole scope; repeats get a new seed.
    const by = Map.groupBy(pool.map((q) => ({ q, r: Math.random() })).sort((x, y) => x.r - y.r).map((x) => x.q), (q) => q.lesson_id);
    const decks = [...by.values()].map((d) => ({ d, r: Math.random() })).sort((x, y) => x.r - y.r).map((x) => x.d), picked: any[] = [];
    for (let i = 0; picked.length < n; i++) { const d = decks[i % decks.length], k = Math.floor(i / decks.length); if (k < d.length) picked.push(d[k]); else if (decks.every((e) => k >= e.length)) break; }
    const specs = picked.map((q) => ({ id: q.id, spec: q.spec, level: JSON.parse(q.spec).level })).sort((x, y) => x.level - y.level);
    const minutes = specs.reduce((s, q) => s + [0, 1.5, 2.5, 4][q.level], 0);
    const id = await db.tx(async (d) => {
      const [t] = await d.all('INSERT INTO tests(user_id, scope, title, minutes, created_at) VALUES(?,?,?,?,?) RETURNING id', c.get('user'), scope, place, Math.ceil(minutes), now());
      await d.all(`INSERT INTO answers(test_id, user_id, question_id, pos, seed, spec, at) VALUES ${specs.map(() => '(?,?,?,?,?,?,?)')}`, ...specs.flatMap((q, i) => [t.id, c.get('user'), q.id, i, seedNow(), q.spec, now()]));
      return t.id;
    });
    return c.json({ id });
  });
  const testOf = async (c: any) => { const id = Number(c.req.param('id')), t = Number.isSafeInteger(id) && await one('SELECT * FROM tests WHERE id=? AND user_id=?', id, c.get('user')); if (!t) throw new Bad(404, 'Không tìm thấy bài kiểm tra.'); return t; };
  const testView = async (t: any) => {
    const rows = await all('SELECT a.id, a.question_id, a.seed, a.spec, a.given, a.correct, l.id AS lesson, l.title AS "lessonTitle" FROM answers a JOIN questions q ON q.id=a.question_id JOIN lessons l ON l.id=q.lesson_id WHERE a.test_id=? ORDER BY a.pos', t.id);
    const done = t.submitted_at != null;
    return {
      id: t.id, title: t.title, scope: t.scope, minutes: t.minutes, createdAt: t.created_at, submittedAt: t.submitted_at, score: t.score, now: now(),
      questions: rows.map((r) => {
        const spec: Spec = JSON.parse(r.spec), given = r.given ? JSON.parse(r.given) : [], g = grade(spec, r.seed, given);
        return { id: r.id, lesson: r.lesson, lessonTitle: r.lessonTitle, ...show(spec, r.seed), know: g.know, given, ...(done ? { result: g } : {}) };
      }),
    };
  };
  app.get('/api/tests/:id', async (c) => c.json(await testView(await testOf(c))));
  app.post('/api/tests/:id/submit', async (c) => {
    const t = await testOf(c), b = await body(c);
    await db.tx(async (d) => {
      if (!(await d.all('UPDATE tests SET submitted_at=? WHERE id=? AND submitted_at IS NULL RETURNING id', now(), t.id)).length) throw new Bad(409, 'Bài này đã nộp rồi.');
      const rows = await d.all('SELECT a.id, a.seed, a.spec, q.lesson_id FROM answers a JOIN questions q ON q.id=a.question_id WHERE test_id=?', t.id);
      const by = new Map<string, number[]>();
      for (const r of rows) {
        const given = givenOf(b.answers?.[r.id]), ok = +grade(JSON.parse(r.spec), r.seed, given).correct;
        await d.all('UPDATE answers SET given=?, correct=?, at=? WHERE id=?', JSON.stringify(given), ok, now(), r.id);
        by.set(r.lesson_id, [...(by.get(r.lesson_id) ?? []), ok]);
      }
      const marks = [...by.values()].flat();
      await d.all('UPDATE tests SET score=? WHERE id=?', Math.round((100 * marks.reduce((s, x) => s + x, 0)) / marks.length) / 10, t.id);
      for (const [id, m] of by) {
        const share = m.reduce((s, x) => s + x, 0) / m.length;
        await touch(d, c.get('user'), id);
        const [p] = await d.all('SELECT best, box FROM progress WHERE user_id=? AND lesson_id=?', c.get('user'), id);
        const box = share >= 0.8 ? Math.min(p.box + 1, BOX_DAYS.length) : 1;
        // Only a test on the lesson itself sets its best mark; wider tests just move the review date.
        await d.all('UPDATE progress SET best=?, box=?, due_at=? WHERE user_id=? AND lesson_id=?', t.scope === id ? Math.max(p.best ?? 0, Math.round(share * 100) / 10) : p.best, box, now() + BOX_DAYS[box - 1] * DAY, c.get('user'), id);
      }
    });
    return c.json(await testView(await testOf(c)));
  });

  app.get('/api/dashboard', async (c) => {
    const u = c.get('user');
    const [due, tests, weak, marks, last] = await Promise.all([
      all('SELECT l.id, l.title, l.course_id AS course, p.due_at AS "dueAt" FROM progress p JOIN lessons l ON l.id=p.lesson_id WHERE p.user_id=? AND p.due_at<=? AND l.ready=1 ORDER BY p.due_at LIMIT 20', u, now()),
      all('SELECT id, title, score, created_at AS "createdAt", submitted_at AS "submittedAt" FROM tests WHERE user_id=? ORDER BY id DESC LIMIT 200', u),
      all(`SELECT l.id, l.title, CAST(COUNT(*) AS INTEGER) AS total, CAST(SUM(a.correct) AS INTEGER) AS correct FROM answers a JOIN questions q ON q.id=a.question_id JOIN lessons l ON l.id=q.lesson_id
        WHERE a.user_id=? AND a.correct IS NOT NULL GROUP BY l.id, l.title HAVING COUNT(*)>=3 AND AVG(a.correct)<0.7 ORDER BY AVG(a.correct) LIMIT 6`, u),
      all('SELECT at, correct FROM answers WHERE user_id=? AND correct IS NOT NULL AND at>? ORDER BY at', u, now() - 60 * DAY),
      one('SELECT l.id, l.title FROM progress p JOIN lessons l ON l.id=p.lesson_id WHERE p.user_id=? AND p.read_at IS NOT NULL AND l.ready=1 ORDER BY p.read_at DESC LIMIT 1', u),
    ]);
    // The learners are in Vietnam; the online server runs in UTC.
    const days = [...Map.groupBy(marks, (m) => new Date(m.at + 7 * 3_600_000).toISOString().slice(0, 10))].map(([day, m]) => ({ day, total: m.length, correct: m.reduce((s, x) => s + x.correct, 0) }));
    return c.json({ due, tests, weak, days, last: last ?? null });
  });

  const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/gi, 'd').toLowerCase();
  let index: { id: string; title: string; key: string; body: string }[] | null = null;
  app.get('/api/search', async (c) => {
    const words = plain(c.req.query('q') ?? '').split(/\s+/).filter(Boolean).slice(0, 8);
    if (!words.length) return c.json([]);
    index ??= (await all('SELECT id, title, parts FROM lessons WHERE ready=1 ORDER BY course_id, pos')).map((l) => ({ id: l.id, title: l.title, key: plain(l.title), body: plain(l.parts) }));
    return c.json(index.map((l) => ({ id: l.id, title: l.title, hit: words.every((w) => l.key.includes(w)) ? 2 : words.every((w) => l.key.includes(w) || l.body.includes(w)) ? 1 : 0 })).filter((l) => l.hit).sort((x, y) => y.hit - x.hit).slice(0, 12).map(({ id, title }) => ({ id, title })));
  });
  app.all('/api/*', (c) => c.json({ error: 'Không có địa chỉ này.' }, 404));
  return app;
}

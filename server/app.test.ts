import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from './app.ts';
import { PGlite } from '@electric-sql/pglite';
import { createPostgresSchema, openPostgres, openSqlite, sync, type Db } from './db.ts';
import { parseLesson } from './content.ts';

const text = 'time: 5\n# Hình dung\nNội dung về đạo hàm\n# Câu hỏi\n? 1 a=2..9\n$[[a]]+1$?\n= a+1\nv: 1+a\nk: cộng\ns: $[[a+1]]$\n? 2\nChọn?\n* Đúng\n- Sai\nk: kk\ns: ss\n';
const course = (t = text) => [{ id: 'gt', title: 'GT', source: '', chapters: ['C1'], lessons: [{ id: 'gt/a', course: 'gt', chapter: 1, pos: 1, title: 'Bài A', sections: '1', ready: true, ...parseLesson(t) }] }];
const postgres = async (): Promise<Db> => {
  const lite = new PGlite(), query = (q: string, a?: any[]) => lite.query<any>(q, a);
  await createPostgresSchema({ query });
  return openPostgres({ query, connect: async () => ({ query, release() {} }) });
};
for (const [kind, open] of [['sqlite', () => openSqlite(':memory:')], ['postgres', postgres]] as const) {
const setup = async () => {
  let clock = 1e12;
  const db = await open(); await sync(db, course()); await sync(db, course());
  const app = createApp(db, () => clock);
  const client = () => {
    let cookie = '';
    return async (path: string, body?: any) => {
      const r = await app.request('/api' + path, body === undefined ? { headers: { cookie } } : { method: 'POST', body: JSON.stringify(body), headers: { cookie, 'content-type': 'application/json' } });
      for (const s of r.headers.getSetCookie()) cookie = s.split(';')[0];
      return { status: r.status, data: await r.json() as any };
    };
  };
  return { db, app, client, tick: (ms: number) => (clock += ms) };
};

test(`${kind}: practice never leaks the answer, and check grades`, async () => {
  const api = (await setup()).client(), qs = (await api('/lessons/gt/a/practice')).data;
  assert.doesNotMatch(JSON.stringify(qs), /answer|verify|solution|know/);
  const a = Number(qs[0].stem.match(/\$(\d+)/)[1]);
  assert.equal((await api('/check', { id: qs[0].id, seed: qs[0].seed, given: [String(a + 1)] })).data.correct, true);
  assert.equal((await api('/check', { id: qs[0].id, seed: qs[0].seed, given: ['0'] })).data.correct, false);
  assert.equal((await api('/check', { id: 'x', seed: 1, given: [] })).status, 404);
  assert.equal((await api('/check', { id: qs[0].id, seed: 'x', given: [] })).status, 400);
});
test(`${kind}: test flow: knowledge first, answers only after submit, review date set`, async () => {
  const s = await setup(), api = s.client(), { id } = (await api('/tests', { scope: 'gt/a', count: 5 })).data;
  const t = (await api('/tests/' + id)).data;
  assert.equal(t.questions.length, 2); assert.equal(t.questions[0].know, 'cộng'); assert.equal(t.questions[0].result, undefined);
  const answers: any = {};
  for (const q of t.questions) answers[q.id] = q.kind === 'mc' ? [String(q.options.indexOf('Đúng'))] : [String(Number(q.stem.match(/\$(\d+)/)[1]) + 1)];
  const done = (await api(`/tests/${id}/submit`, { answers })).data;
  assert.equal(done.score, 10); assert.ok(done.questions[0].result.solution);
  assert.equal((await api(`/tests/${id}/submit`, { answers })).status, 409);
  assert.equal((await s.client()('/tests/' + id)).status, 404);
  assert.equal((await api('/dashboard')).data.due.length, 0);
  s.tick(2 * 86_400_000);
  assert.equal((await api('/dashboard')).data.due[0].id, 'gt/a');
  assert.equal((await api('/courses')).data[0].chapters[0].lessons[0].best, 10);
});
test(`${kind}: guest progress survives register, logout, login; brute force is slowed`, async () => {
  const s = await setup(), api = s.client();
  await api('/lessons/gt/a/read', {});
  assert.equal((await api('/register', { name: 'Lan', password: 'short' })).status, 400);
  assert.equal((await api('/register', { name: 'Lan', password: 'mat-khau-dai' })).data.name, 'Lan');
  assert.equal((await s.client()('/register', { name: 'lan', password: 'mat-khau-dai' })).status, 409);
  await api('/logout', {});
  assert.equal((await api('/me')).data.name, null);
  assert.equal((await api('/login', { name: 'Lan', password: 'mat-khau-dai' })).data.name, 'Lan');
  assert.ok((await api('/courses')).data[0].chapters[0].lessons[0].readAt);
  const bad = s.client();
  for (let i = 0; i < 5; i++) assert.equal((await bad('/login', { name: 'Lan', password: 'sai-mat-khau' })).status, 401);
  assert.equal((await bad('/login', { name: 'Lan', password: 'mat-khau-dai' })).status, 429);
});
test(`${kind}: login moves the work of a guest into the account, on every device`, async () => {
  const s = await setup(), phone = s.client(), pc = s.client(), who = { name: 'Lan', password: 'mat-khau-dai' };
  const take = async (api: typeof phone, right: boolean) => {
    const { id } = (await api('/tests', { scope: 'gt/a', count: 5 })).data, answers: any = {};
    if (right) for (const q of (await api('/tests/' + id)).data.questions) answers[q.id] = q.kind === 'mc' ? [String(q.options.indexOf('Đúng'))] : [String(Number(q.stem.match(/\$(\d+)/)[1]) + 1)];
    await api(`/tests/${id}/submit`, { answers });
    return id;
  };
  const list = async (api: typeof phone) => (await api('/dashboard')).data.tests.map((t: any) => t.id);
  await phone('/register', who);
  const a = await take(phone, false); s.tick(1000);
  const b = await take(pc, true); await pc('/lessons/gt/a/read', {});
  assert.equal((await pc('/login', { ...who, password: 'sai-mat-khau' })).status, 401);
  assert.deepEqual(await list(pc), [b]);
  await pc('/login', who);
  assert.deepEqual(await list(pc), [b, a]); assert.deepEqual(await list(phone), [b, a]);
  assert.equal((await phone('/tests/' + b)).data.score, 10);
  const l = (await phone('/courses')).data[0].chapters[0].lessons[0];
  assert.equal(l.best, 10); assert.ok(l.readAt);
  assert.equal((await s.db.all('SELECT id FROM users')).length, 1);
  // Changing from one named account to another must not mix them.
  await s.client()('/register', { name: 'Minh', password: 'mat-khau-dai' });
  await pc('/login', { name: 'Minh', password: 'mat-khau-dai' });
  assert.deepEqual(await list(pc), []); assert.deepEqual(await list(phone), [b, a]);
});
test(`${kind}: search ignores accents; form posts are refused`, async () => {
  const s = await setup();
  assert.equal((await s.client()('/search?q=dao%20ham')).data[0].id, 'gt/a');
  assert.equal((await s.app.request('/api/logout', { method: 'POST', body: 'a=1', headers: { 'content-type': 'application/x-www-form-urlencoded' } })).status, 400);
});
test(`${kind}: reading stores no visitor, and a failed transaction leaves nothing`, async () => {
  const s = await setup(), api = s.client();
  for (const p of ['/me', '/courses', '/lessons/gt/a', '/dashboard']) assert.equal((await api(p)).status, 200);
  assert.equal((await s.db.all('SELECT id FROM users')).length, 0);
  await assert.rejects(s.db.tx(async (d) => { await d.all('INSERT INTO users(created_at) VALUES(1)'); throw new Error('x'); }));
  assert.equal((await s.db.all('SELECT id FROM users')).length, 0);
  assert.equal((await api('/tests/abc')).status, 404);
});
}

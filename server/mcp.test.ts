import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { Client } from '@modelcontextprotocol/client';
import { getDefaultEnvironment, StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { BOOKS, openBooks, sectionsOf } from './books.ts';
import { loadContent, ROOT } from './content.ts';
import { FEATURES, findLessons } from './mcp.ts';
import { answers, instantiate } from './quiz.ts';

const client = new Client({ name: 'test', version: '1.0.0' });
before(() => client.connect(new StdioClientTransport({ command: process.execPath, args: [join(ROOT, 'server/mcp.ts')], env: getDefaultEnvironment() })));
after(() => client.close());
const call = async (name: string, args: Record<string, unknown> = {}) => {
  const r = await client.callTool({ name, arguments: args }) as { isError?: boolean; content: { type: string; text?: string; data?: string }[] };
  return { bad: !!r.isError, text: r.content.map((c) => c.text ?? '').join('\n'), images: r.content.filter((c) => c.type === 'image') };
};
const lessons = loadContent().flatMap((c) => c.lessons);

test('every lesson points at real textbook sections', () => {
  for (const l of lessons) for (const s of sectionsOf(l.course, l.sections)) assert.ok(s.from <= s.to, l.id);
  assert.deepEqual(sectionsOf('xac-suat', '11.4-11.7').map((s) => s.no), ['11.4', '11.5', '11.6', '11.7']);
  assert.deepEqual(sectionsOf('giai-tich', 'T1: 5.1; T2: 1.1').map((s) => s.book + s.no), ['calc15.1', 'calc21.1']);
  assert.deepEqual(sectionsOf('dai-so', 'A, D').map((s) => s.title), ['Complex Numbers', 'Polynomials']);
});

test('tools and the prompt are listed', async () => {
  assert.deepEqual((await client.listTools()).tools.map((t) => t.name).sort(), ['oly_check_answer', 'oly_explain', 'oly_find_features', 'oly_find_lessons', 'oly_practice', 'oly_read_book', 'oly_read_lesson', 'oly_search_books']);
  assert.match(JSON.stringify(await client.getPrompt({ name: 'eli5', arguments: { topic: 'đạo hàm' } })), /oly_explain/);
});

test('a concept brings its lesson, features and textbook sections', async () => {
  for (const [q, id] of [['đạo hàm', 'giai-tich/dao-ham'], ['dao ham la gi', 'giai-tich/dao-ham'], ['định lý Bayes', 'xac-suat/bayes'], ['chain rule', 'giai-tich/quy-tac-xich'], ['định thức', 'dai-so/dinh-thuc']]) {
    const r = await call('oly_explain', { topic: q });
    assert.match(r.text, new RegExp(`Mã bài: ${id}\\.`), q);
    for (const need of ['## Hình dung', '## Công thức', 'Chuyện đời thường', '/bai/' + id, 'book="']) assert.ok(r.text.includes(need), `${q}: ${need}`);
  }
  assert.ok((await call('oly_explain', { topic: 'zzzqqq' })).bad);
});

test('every lesson can be read, with no raw markup left', async () => {
  for (const l of lessons) { const r = await call('oly_read_lesson', { lesson: l.id }); assert.ok(!r.bad, l.id + r.text); assert.doesNotMatch(r.text, /^@(sim|video|story)|\[\[|undefined|NaN/m, l.id); }
  assert.ok((await call('oly_read_lesson', { lesson: '../../package' })).bad);
  assert.equal((await call('oly_find_lessons')).text.split('\n').length, lessons.length);
});

test('features have titles and links', async () => {
  assert.deepEqual(['sim', 'film', 'video'].map((k) => FEATURES.filter((f) => f.kind === k).length > 4), [true, true, true]);
  assert.match((await call('oly_find_features', { query: 'xét nghiệm' })).text, /xac-suat\/bayes/);
});

test('practice hides the answer and grading works for both kinds', async () => {
  for (let i = 0; i < 25; i++) {
    const p = await call('oly_practice', { lesson: 'giai-tich/dao-ham' }), [, question, seed] = p.text.match(/question="(.+)" seed=(\d+)/)!;
    assert.doesNotMatch(p.text, /Đáp án|Lời giải/);
    const q = lessons.find((l) => l.id === 'giai-tich/dao-ham')!.questions[Number(question.split('#')[1]) - 1];
    instantiate(q, +seed);
    if (q.kind === 'num') assert.match((await call('oly_check_answer', { question, seed: +seed, answer: answers(q, +seed).map(String) })).text, /^ĐÚNG/);
    else {
      const all = await Promise.all(['A', 'b', 'C', 'D'].slice(0, q.options.length).map((x) => call('oly_check_answer', { question, seed: +seed, answer: [x] })));
      assert.equal(all.filter((x) => x.text.startsWith('ĐÚNG')).length, 1);
      assert.ok((await call('oly_check_answer', { question, seed: +seed, answer: ['Z'] })).bad);
    }
  }
});

test('without the books the lessons still work', () => {
  const dir = mkdtempSync(join(tmpdir(), 'oly-'));
  try {
    assert.throws(() => openBooks(dir).search('limit', undefined, 5), /không có sách gốc/);
    assert.throws(() => openBooks(dir).text('calc1', 16), /không có chữ/);
    assert.equal(findLessons('chain rule', openBooks(dir))[0].id, 'giai-tich/quy-tac-xich');
    writeFileSync(join(dir, 'calc1.txt'), Array.from({ length: 769 }, (_, i) => (i === 19 ? 'a purple zebra' : 'words')).join('\f'));
    assert.deepEqual(openBooks(dir).search('zebra', undefined, 5).map((h) => [h.book, h.page, h.snippet]), [['calc1', 20, 'a purple zebra']]);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

const here = (file: string) => existsSync(join(ROOT, 'sources', file));
test('the real books: search, text and page pictures', { skip: !BOOKS.every((b) => here(b.id + '.txt') && here(b.pdf)) && 'sources/ is not on this computer' }, async () => {
  assert.match((await call('oly_search_books', { query: 'mean value theorem' })).text, /mục 4\.4/);
  for (const b of BOOKS) {
    const s = b.sections[5], r = await call('oly_read_book', { book: b.id, section: s.no, pages: 1 });
    assert.ok(r.text.includes(`page=${s.from}`) && r.text.replace(/\s+/g, '').includes(s.title.replace(/\s+/g, '').slice(0, 12)), `${b.id} ${s.no}`);
    assert.equal(r.images.length, 1, r.text.slice(-400)); assert.ok(r.images[0].data!.startsWith('/9j/')); // JPEG
  }
  assert.ok((await call('oly_read_book', { book: 'calc1', page: 9999 })).bad);
  assert.ok((await call('oly_read_book', { book: 'calc1', section: '99.9' })).bad);
});

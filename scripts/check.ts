// Validates every lesson: structure, 40 random instances per question, and independent re-derivation of each answer.
import { STORIES } from '../web/src/stories/scenes.ts';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { availableParallelism } from 'node:os';
import { join } from 'node:path';
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';
import { loadContent, ROOT, type Course, type Lesson } from '../server/content.ts';
import { figure, paint, parseFormulas, segments } from '../server/explain.ts';
import { fill, answers, evaluate, grade, instantiate, show } from '../server/quiz.ts';
const katex = createRequire(import.meta.url)('katex');
console.warn = () => {}; // KaTeX reports missing width metrics for Vietnamese letters; they still render.

const simFile = join(ROOT, 'web/src/sims/index.tsx');
const sims = existsSync(simFile) ? new Set([...readFileSync(simFile, 'utf8').matchAll(/^  '?([\w-]+)'?: \{/gm)].map((m) => m[1])) : null;
const errors: string[] = [];
let questions = 0, formulas = 0;

const math = (where: string, text: string) => {
  const t = text.replace(/^@(sim|video|story) .*$/gm, '').replace(/`[^`]*`/g, '');
  for (const m of t.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g))
    try { katex.renderToString(m[1] ?? m[2], { throwOnError: true, strict: 'ignore' }); } catch (e: any) { errors.push(`${where}: KaTeX: ${e.message.slice(0, 140)}`); }
  if (((t.replace(/\\\$/g, '').match(/\$/g) ?? []).length) % 2) errors.push(`${where}: lẻ dấu $`);
  if (/\[\[|NaN|undefined/.test(t)) errors.push(`${where}: còn ký hiệu mẫu, NaN hoặc undefined: ${t.slice(0, 80)}`);
};

// Usage: node scripts/check.ts [regular expression for lesson ids]. Lessons are shared out between worker threads.
function checkLesson(l: Lesson) {
  for (const need of ['Hình dung', 'Bài giảng', 'Công thức', 'Ví dụ', 'Ngoài đời', 'Lỗi hay gặp']) if (!l.parts.some((p) => p.title === need)) errors.push(`${l.id}: thiếu phần ${need}`);
  if (l.questions.length < 6) errors.push(`${l.id}: chỉ có ${l.questions.length} câu`);
  if (!l.parts.some((p) => p.body.includes('@sim '))) errors.push(`${l.id}: chưa có mô phỏng`);
  for (const p of l.parts) {
    math(`${l.id}/${p.title}`, p.title === 'Công thức' ? p.body.replace(/^  [~>+=#] .*$/gm, '') : p.body);
    for (const m of p.body.matchAll(/^@(sim|video|story) (\S+) ?(.*)$/gm)) {
      if (m[1] === 'sim' && sims && !sims.has(m[2])) errors.push(`${l.id}: không có sim ${m[2]}`);
      if (m[1] === 'story' && !STORIES[m[2]]) errors.push(`${l.id}: không có phim ${m[2]}`);
      if (m[1] === 'video' && !existsSync(join(ROOT, 'web/public/video', m[2] + '.webm'))) errors.push(`${l.id}: không có video ${m[2]}`);
      if (m[3]) try { JSON.parse(m[3]); } catch { errors.push(`${l.id}: JSON sai: ${m[0].slice(0, 80)}`); }
    }
  }
  try { for (const f of parseFormulas(l.parts.find((p) => p.title === 'Công thức')?.body ?? '')) {
    const at = `${l.id} công thức "${f.head.slice(0, 40)}"`, n = f.note; formulas++;
    if (!n) { errors.push(`${at}: chưa có giải thích`); continue; }
    if (!n.say || !n.parts.length) errors.push(`${at}: thiếu ~ hoặc >`);
    const heads = segments(f.head), used = new Set<number>(), pieces = n.parts.map((p) => p[0]);
    for (const h of heads) math(at, `$${paint(h, pieces, ['#fff'], used)}$`);
    if (heads.length) pieces.forEach((p, i) => { if (!used.has(i)) errors.push(`${at}: không thấy mẩu ${p}`); else math(at, `$${p}$`); });
    math(at, n.say); n.parts.forEach((p) => math(at, p[1]));
    const env0 = Object.fromEntries(n.sliders.map((s) => [s.name, s.value]));
    for (const env of [env0, ...n.sliders.flatMap((s) => [{ ...env0, [s.name]: s.lo }, { ...env0, [s.name]: s.hi }])]) {
      for (const [t, w] of n.steps) { const x = fill(t, env); math(at, `$${x}$`); math(at, fill(w, env)); if (/NaN|Infinity|undefined/.test(x)) errors.push(`${at}: ${x} với ${JSON.stringify(env)}`); }
      if (n.fig && !figure(n.fig, env).shapes.some((s) => s.pts.some((q) => q.every(Number.isFinite)))) errors.push(`${at}: hình trống`);
    }
  } } catch (e: any) { errors.push(`${l.id} công thức: ${e.message}`); }
  l.questions.forEach((q, i) => {
    const at = `${l.id} câu ${i + 1}`;
    questions++;
    if (!q.know || !q.solution) errors.push(`${at}: thiếu k: hoặc s:`);
    if (q.kind === 'mc' && q.options.filter((o) => o.right).length !== 1) errors.push(`${at}: phải có đúng một đáp án đúng`);
    if (q.kind === 'num' && (!q.answer || !q.verify)) return void errors.push(`${at}: thiếu = hoặc v:`);
    try {
      for (let seed = 1; seed <= (q.params.length ? 40 : 1); seed++) {
        const env = instantiate(q, seed), s = show(q, seed), g = grade(q, seed, ['0']);
        if (seed <= 6) for (const t of [s.stem, ...(s.options ?? []), g.know, g.solution, g.answer]) math(at, t);
        if (s.options && new Set(s.options).size < s.options.length) { errors.push(`${at}: đáp án trùng nhau ${JSON.stringify(env)}`); break; }
        const got = q.verify ? [evaluate(q.verify, env)].flat() : [];
        if (q.kind === 'mc') { if (q.verify && got[0] !== true) { errors.push(`${at}: v: sai ${JSON.stringify(env)}`); break; } continue; }
        const want = answers(q, seed);
        if (want.length !== got.length || want.some((w, j) => !(typeof w === 'number' && (w === got[j] || Math.abs(w - got[j]) <= 2e-4 * Math.max(Math.abs(w), 1e-3))))) {
          errors.push(`${at}: đáp án ${want} khác kiểm chứng ${got} với ${JSON.stringify(env)}`); break;
        }
      }
    } catch (e: any) { errors.push(`${at}: ${e.message}`); }
  });
}

const only = process.argv[2] ?? '';
let courses: Course[];
try { courses = loadContent(); } catch (e: any) { console.error(e.message); process.exit(1); }
const lessons = courses.flatMap((c) => c.lessons).filter((l) => l.ready && new RegExp(isMainThread ? only : workerData.only).test(l.id));
if (!isMainThread) {
  parentPort!.on('message', (i: number) => { errors.length = questions = 0; checkLesson(lessons[i]); parentPort!.postMessage({ i, errors: [...errors], questions }); });
} else {
  let next = 0;
  const found: string[][] = [];
  await Promise.all(Array.from({ length: Math.min(6, Math.max(1, availableParallelism() - 2), lessons.length) }, () => new Promise<void>((done, fail) => {
    const w = new Worker(new URL(import.meta.url), { workerData: { only } });
    const give = () => { if (next < lessons.length) w.postMessage(next++); else w.terminate().then(() => done()); };
    w.on('message', (m) => { found[m.i] = m.errors; questions += m.questions; give(); }).on('error', fail);
    give();
  })));
  errors.push(...found.flat());
  let md = '# Danh sách bài\n\nTệp này do `npm run check` sinh ra.\n';
  for (const c of courses) {
    md += `\n## ${c.title}\n`;
    c.chapters.forEach((ch, k) => {
      md += `\n### ${k + 1}. ${ch}\n\n`;
      for (const l of c.lessons.filter((x) => x.chapter === k + 1)) md += `- [${l.ready ? 'x' : ' '}] \`${l.id}\` ${l.title} (${l.sections})\n`;
    });
  }
  writeFileSync(join(ROOT, 'docs/SYLLABUS.md'), md);
  console.log(`${lessons.length}/${courses.flatMap((c) => c.lessons).length} bài, ${questions} câu hỏi, ${errors.length} lỗi`);
  for (const e of errors.slice(0, 60)) console.log(' - ' + e);
  process.exitCode = errors.length ? 1 : 0;
}

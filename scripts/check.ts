// Validates every lesson: structure, 40 random instances per question, and independent re-derivation of each answer.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { loadContent, ROOT } from '../server/content.ts';
import { answers, evaluate, grade, instantiate, show } from '../server/quiz.ts';
const katex = createRequire(import.meta.url)('katex');

const simFile = join(ROOT, 'web/src/sims/index.tsx');
const sims = existsSync(simFile) ? new Set([...readFileSync(simFile, 'utf8').matchAll(/^  '?([\w-]+)'?: \{/gm)].map((m) => m[1])) : null;
const errors: string[] = [];
let questions = 0, ready = 0, md = '# Danh sách bài\n\nTệp này do `npm run check` sinh ra.\n';

const math = (where: string, text: string) => {
  const t = text.replace(/^@(sim|video) .*$/gm, '').replace(/`[^`]*`/g, '');
  for (const m of t.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g))
    try { katex.renderToString(m[1] ?? m[2], { throwOnError: true, strict: 'ignore' }); } catch (e: any) { errors.push(`${where}: KaTeX: ${e.message.slice(0, 140)}`); }
  if (((t.replace(/\\\$/g, '').match(/\$/g) ?? []).length) % 2) errors.push(`${where}: lẻ dấu $`);
  if (/\[\[|NaN|undefined/.test(t)) errors.push(`${where}: còn ký hiệu mẫu, NaN hoặc undefined: ${t.slice(0, 80)}`);
};

let courses;
try { courses = loadContent(); } catch (e: any) { console.error(e.message); process.exit(1); }
for (const c of courses) {
  md += `\n## ${c.title}\n`;
  c.chapters.forEach((ch, k) => {
    md += `\n### ${k + 1}. ${ch}\n\n`;
    for (const l of c.lessons.filter((x) => x.chapter === k + 1)) {
      md += `- [${l.ready ? 'x' : ' '}] \`${l.id}\` ${l.title} (${l.sections})\n`;
      if (!l.ready) continue;
      ready++;
      for (const need of ['Hình dung', 'Bài giảng', 'Công thức', 'Ví dụ', 'Ngoài đời', 'Lỗi hay gặp']) if (!l.parts.some((p) => p.title === need)) errors.push(`${l.id}: thiếu phần ${need}`);
      if (l.questions.length < 6) errors.push(`${l.id}: chỉ có ${l.questions.length} câu`);
      if (!l.parts.some((p) => p.body.includes('@sim '))) errors.push(`${l.id}: chưa có mô phỏng`);
      for (const p of l.parts) {
        math(`${l.id}/${p.title}`, p.body);
        for (const m of p.body.matchAll(/^@(sim|video) (\S+) ?(.*)$/gm)) {
          if (m[1] === 'sim' && sims && !sims.has(m[2])) errors.push(`${l.id}: không có sim ${m[2]}`);
          if (m[1] === 'video' && !existsSync(join(ROOT, 'web/public/video', m[2] + '.webm'))) errors.push(`${l.id}: không có video ${m[2]}`);
          if (m[3]) try { JSON.parse(m[3]); } catch { errors.push(`${l.id}: JSON sai: ${m[0].slice(0, 80)}`); }
        }
      }
      l.questions.forEach((q, i) => {
        const at = `${l.id} câu ${i + 1}`;
        questions++;
        if (!q.know || !q.solution) errors.push(`${at}: thiếu k: hoặc s:`);
        if (q.kind === 'mc' && q.options.filter((o) => o.right).length !== 1) errors.push(`${at}: phải có đúng một đáp án đúng`);
        if (q.kind === 'num' && (!q.answer || !q.verify)) return errors.push(`${at}: thiếu = hoặc v:`);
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
  });
}
writeFileSync(join(ROOT, 'docs/SYLLABUS.md'), md);
const total = courses.reduce((s, c) => s + c.lessons.length, 0);
console.log(`${ready}/${total} bài, ${questions} câu hỏi, ${errors.length} lỗi`);
for (const e of errors.slice(0, 60)) console.log(' - ' + e);
process.exitCode = errors.length ? 1 : 0;

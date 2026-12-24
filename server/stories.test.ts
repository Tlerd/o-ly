import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import katex from 'katex';
import { Pen } from '../web/src/stories/pen.ts';
import { clock, startVals, stepAt, STORIES, total } from '../web/src/stories/scenes.ts';

/** A canvas that only checks its numbers. */
const fake = () => new Proxy({ globalAlpha: 1 } as any, { get: (o, k) => (k in o ? o[k] : (...a: unknown[]) => { for (const x of a) if (typeof x === 'number' && !Number.isFinite(x)) throw new Error(`${String(k)}(${a})`); }), set: (o, k, v) => { if (typeof v === 'string' && /NaN|undefined/.test(v)) throw new Error(`${String(k)}=${v}`); o[k] = v; return true; } });

for (const [id, s] of Object.entries(STORIES)) test(`phim ${id}`, () => {
  assert.ok(existsSync(`content/${s.lesson}.md`), s.lesson);
  const cases = [startVals(s), ...[2, 3, 7, 12].map((seed) => startVals(s, { seed })), ...Object.entries(s.params ?? {}).flatMap(([k, p]) => [p[1], p[2]].map((x) => startVals(s, { [k]: x }))), ...Object.entries(s.choices ?? {}).flatMap(([k, c]) => c[1].map((_, x) => startVals(s, { [k]: x })))];
  for (const v of cases) for (let t = 0, T = total(s); t <= T; t += T / 60) {
    const k = clock(s, t), step = s.steps[stepAt(s, t)], say = typeof step.say === 'function' ? step.say(v) : step.say, f = step.tex?.(v, k) ?? '';
    s.draw(new Pen(fake()), v, k, t);
    assert.doesNotMatch(say + f, /NaN|undefined|Infinity/, JSON.stringify(v));
    if (f) katex.renderToString(f, { throwOnError: true, strict: 'ignore' });
  }
});

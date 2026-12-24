import * as lib from './mathlib.ts';

export type Kind = 'num' | 'mc';
export interface Spec {
  kind: Kind; level: number; params: [string, string, boolean][]; cond?: string; stem: string;
  answer?: string; verify?: string; labels?: string; unit?: string; pretty?: string;
  options: { text: string; right: boolean }[]; know: string; solution: string;
}
export interface Shown { kind: Kind; level: number; stem: string; options?: string[]; labels?: string[]; blanks?: number; unit?: string }
type Env = Record<string, number>;

const names = Object.keys(lib), values = Object.values(lib);
const cache = new Map<string, Function>();
/** Lesson files are trusted local content, so expressions are plain JavaScript. */
export function evaluate(expr: string, env: Env): any {
  const key = Object.keys(env).join() + '|' + expr;
  let f = cache.get(key);
  if (!f) {
    // Parameters shadow library names, so a lesson may use C or S as a variable.
    const free = names.map((n, i) => [n, i] as const).filter(([n]) => !(n in env));
    const g = new Function(...free.map(([n]) => n), ...Object.keys(env), `"use strict"; return (${expr});`);
    f = (...a: number[]) => g(...free.map(([, i]) => values[i]), ...a);
    cache.set(key, f);
  }
  return f(...Object.values(env));
}

export function parseQuestions(text: string): Spec[] {
  const out: Spec[] = [];
  let q: Spec | null = null, field: 'stem' | 'know' | 'solution' | 'opt' | null = null;
  for (const line of text.split('\n')) {
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^\? ([123])\s*(.*)$/))) {
      const params = [...m[2].matchAll(/(\w+)(:?=)(\S+)/g)].map((p): [string, string, boolean] => [p[1], p[3], p[2] === ':=']);
      q = { kind: 'num', level: +m[1], params, stem: '', options: [], know: '', solution: '' };
      out.push(q); field = 'stem';
    } else if (!q) { if (line.trim()) throw new Error('Nội dung trước câu hỏi đầu tiên: ' + line); }
    else if ((field === 'stem' || field === 'opt') && (m = line.match(/^([*-]) (.+)$/))) { q.kind = 'mc'; q.options.push({ text: m[2], right: m[1] === '*' }); field = 'opt'; }
    else if (field !== 'solution' && (m = line.match(/^= (.+)$/))) { q.answer = m[1]; field = null; }
    else if ((m = line.match(/^(if|v|u|l|a|k|s): ?(.*)$/))) {
      const [, k, v] = m;
      if (k === 'k') { q.know = v; field = 'know'; }
      else if (k === 's') { q.solution = v; field = 'solution'; }
      else { q[({ if: 'cond', v: 'verify', u: 'unit', l: 'labels', a: 'pretty' } as const)[k as 'v']] = v as never; if (k !== 'if') field = null; }
    } else if (field === 'stem' || field === 'know' || field === 'solution') q[field] += (q[field] ? '\n' : '') + line;
    else if (line.trim()) throw new Error('Dòng không hiểu: ' + line);
  }
  for (const s of out) { s.stem = s.stem.trim(); s.know = s.know.trim(); s.solution = s.solution.trim(); }
  return out;
}

export const fmt = (x: any): string => {
  if (typeof x !== 'number') return String(x);
  if (Number.isInteger(x)) return String(x);
  const r = Math.abs(x) >= 1000 ? x.toFixed(1) : Math.abs(x) >= 1 ? x.toFixed(4) : x.toPrecision(4);
  const n = Number(r);
  return Math.abs(n) < 1e-4 && n !== 0 ? n.toExponential(2).replace(/e([+-]?)0*(\d+)/, (_, s, d) => `\\times10^{${s === '-' ? '-' : ''}${d}}`) : String(n);
};
export const fill = (text: string, env: Env) =>
  text.replace(/\[\[(.+?)\]\]/g, (_, e: string) => {
    if (e[0] !== '+') return fmt(evaluate(e, env));
    const v = evaluate(e.slice(1), env);
    return (v < 0 ? '- ' : '+ ') + fmt(Math.abs(v));
  });

export function instantiate(q: Spec, seed: number): Env {
  const r = lib.rng(seed);
  for (let tries = 0; tries < 500; tries++) {
    const env: Env = {};
    for (const [name, def, derived] of q.params) {
      let m: RegExpMatchArray | null;
      if (derived) env[name] = evaluate(def, { ...env });
      else if ((m = def.match(/^(-?\d+)\.\.(-?\d+)(?:!(.+))?$/))) {
        const skip = (m[3] ?? '').split(',').filter(Boolean).map(Number);
        const all = lib.range(+m[1], +m[2]).filter((x) => !skip.includes(x));
        env[name] = all[Math.floor(r() * all.length)];
      } else { const all = def.split('|').map((e) => evaluate(e, {})); env[name] = all[Math.floor(r() * all.length)]; }
    }
    if (!q.cond || evaluate(q.cond, env)) return env;
  }
  throw new Error('Không tìm được tham số thỏa điều kiện: ' + q.cond);
}

const parts = (s: string) => s.split(/\s;\s/);
const order = (q: Spec, seed: number) => {
  const r = lib.rng(seed ^ 0x5bd1e995), a = q.options.map((_, i) => i);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

export function show(q: Spec, seed: number): Shown {
  const env = instantiate(q, seed), base = { kind: q.kind, level: q.level, stem: fill(q.stem, env) };
  if (q.kind === 'mc') return { ...base, options: order(q, seed).map((i) => fill(q.options[i].text, env)) };
  return { ...base, blanks: parts(q.answer!).length, labels: q.labels ? parts(fill(q.labels, env)) : undefined, unit: q.unit };
}
export const answers = (q: Spec, seed: number): number[] => { const env = instantiate(q, seed); return parts(q.answer!).map((e) => evaluate(e, env)); };

/** Reads what a student types: 3/4, 1,5, 2pi, sqrt(2)/2, e^2, ln(3), 5%. Returns NaN if it cannot. */
export function parseNumber(input: string): number {
  let s = input.trim().toLowerCase().replace(/−|–/g, '-').replace(/×|·/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/∞/g, 'inf').replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, '');
  let i = 0;
  const fns: Record<string, (x: number) => number> = { sqrt: Math.sqrt, ln: Math.log, log: Math.log10, exp: Math.exp, sin: Math.sin, cos: Math.cos, tan: Math.tan, atan: Math.atan, arctan: Math.atan };
  const eat = (c: string) => (s.startsWith(c, i) ? ((i += c.length), true) : false);
  const add = (): number => { let v = mult(); for (;;) { if (eat('+')) v += mult(); else if (eat('-')) v -= mult(); else return v; } };
  const mult = (): number => { let v = unary(); for (;;) { if (eat('*')) v *= unary(); else if (eat('/')) v /= unary(); else if (i < s.length && /[a-z(]/.test(s[i])) v *= pow(); else return v; } };
  const unary = (): number => (eat('-') ? -unary() : eat('+') ? unary() : pow());
  const pow = (): number => { const b = atom(); return eat('^') ? b ** unary() : b; };
  const atom = (): number => {
    let v: number;
    const n = s.slice(i).match(/^\d*\.?\d+(e[+-]?\d+)?|^\d+\.?/);
    if (n) { i += n[0].length; v = Number(n[0]); }
    else if (eat('(')) { v = add(); if (!eat(')')) return NaN; }
    else {
      const w = s.slice(i).match(/^(sqrt|ln|log|exp|sin|cos|tan|atan|arctan|pi|inf|e)/)?.[0];
      if (!w) { i = s.length + 1; return NaN; }
      i += w.length;
      v = w === 'pi' ? Math.PI : w === 'e' ? Math.E : w === 'inf' ? Infinity : fns[w](atom());
    }
    return eat('%') ? v / 100 : v;
  };
  if (!s) return NaN;
  const v = add();
  return i === s.length ? v : NaN;
}

export const closeEnough = (given: number, right: number) => {
  if (Number.isNaN(given)) return false;
  if (!Number.isFinite(right)) return given === right;
  if (Math.abs(right) < 1e-9) return Math.abs(given) < 1e-6;
  return Math.abs(given - right) <= Math.abs(right) * (Number.isInteger(right) ? 1e-3 : 0.01) + 1e-12;
};

export interface Graded { correct: boolean; know: string; solution: string; answer: string; right?: number }
export function grade(q: Spec, seed: number, given: string[]): Graded {
  const env = instantiate(q, seed), know = fill(q.know, env), solution = fill(q.solution, env);
  if (q.kind === 'mc') {
    const o = order(q, seed), right = o.findIndex((i) => q.options[i].right);
    return { correct: given[0] !== '' && Number(given[0]) === right, know, solution, answer: fill(q.options[o[right]].text, env), right };
  }
  const want = answers(q, seed), labels = q.labels ? parts(fill(q.labels, env)) : [];
  const answer = q.pretty ? fill(q.pretty, env) : want.map((x, i) => `${labels[i] ? labels[i] + ' ' : ''}$${Number.isInteger(x) ? x : fmt(x)}$`).join(', ') + (q.unit ? ' ' + q.unit : '');
  return { correct: want.every((w, i) => closeEnough(parseNumber(given[i] ?? ''), w)), know, solution, answer };
}

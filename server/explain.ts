import { evaluate } from './quiz.ts';

type Env = Record<string, number>;
export interface Slider { name: string; value: number; lo: number; hi: number; step: number }
export interface Note { say: string; parts: [string, string][]; sliders: Slider[]; steps: [string, string][]; fig: string }
export interface Formula { head: string; note?: Note }

/** The formula section: a list of formulas, each with an indented explanation. The format is in docs/CONTENT.md. */
export function parseFormulas(text: string): Formula[] {
  const out: Formula[] = [];
  for (const line of text.split('\n')) {
    if (line.startsWith('- ')) { out.push({ head: line.slice(2) }); continue; }
    if (!line.trim()) continue;
    const m = line.match(/^  ([~>+=#]) (.+)$/), f = out.at(-1);
    if (!m || !f) throw new Error('Dòng công thức không hiểu: ' + line);
    const n = f.note ??= { say: '', parts: [], sliders: [], steps: [], fig: '' }, cut = m[2].lastIndexOf(' | ');
    const pair = (): [string, string] => { if (cut < 0) throw new Error('Thiếu " | ": ' + line); return [m[2].slice(0, cut).trim(), m[2].slice(cut + 3).trim()]; };
    if (m[1] === '~') n.say += (n.say ? ' ' : '') + m[2];
    else if (m[1] === '>') n.parts.push(pair());
    else if (m[1] === '=') n.steps.push(pair());
    else if (m[1] === '#') n.fig += (n.fig ? '; ' : '') + m[2];
    else for (const p of m[2].split(/\s+/)) {
      const s = p.match(/^(\w+)=(-?[\d.]+)\[(-?[\d.]+)\.\.(-?[\d.]+)(?:\/([\d.]+))?\]$/);
      if (!s) throw new Error('Thanh kéo không hiểu: ' + p);
      n.sliders.push({ name: s[1], value: +s[2], lo: +s[3], hi: +s[4], step: +(s[5] ?? 1) });
    }
  }
  return out;
}

export const segments = (head: string) => [...head.matchAll(/\$([^$]+)\$/g)].map((m) => m[1]);
export const bare = (tex: string) => tex.replace(/\\displaystyle|\\[,;!]|\\q?quad/g, '').replace(/\\[dt]frac/g, '\\frac').replace(/[{}\s]|[.,;]$/g, '');

/** Colors each listed piece wherever it stands alone in the TeX. `used` collects the pieces that were found. */
export function paint(tex: string, pieces: string[], colors: readonly string[], used = new Set<number>()): string {
  const order = pieces.map((p, i) => [p, i] as const).sort((a, b) => b[0].length - a[0].length);
  let out = '';
  for (let i = 0; i < tex.length;) {
    const hit = order.find(([p]) => tex.startsWith(p, i) && !(/\\[a-zA-Z]+$/.test(p) && /[a-zA-Z]/.test(tex[i + p.length] ?? '')));
    if (hit) { used.add(hit[1]); out += `{\\textcolor{${colors[hit[1] % colors.length]}}{${hit[0]}}}`; i += hit[0].length; continue; }
    const skip = tex.slice(i).match(/^(\\(?:text|begin|end|operatorname|mathrm)\{[^}]*\}|\\[a-zA-Z]+|\\.)/)?.[0] ?? tex[i];
    out += skip; i += skip.length;
  }
  return out;
}

const splitTop = (s: string) => {
  const out: string[] = []; let depth = 0, from = 0;
  [...s].forEach((c, i) => { if ('([{'.includes(c)) depth++; else if (')]}'.includes(c)) depth--; else if (c === ',' && !depth) { out.push(s.slice(from, i)); from = i + 1; } });
  return [...out, s.slice(from)].map((x) => x.trim());
};
export type Shape = { kind: string; color: number; pts: [number, number][]; fill?: boolean; text?: string; r?: number };
export interface Fig { box: [number, number, number, number]; xl: string; yl: string; axes: boolean; shapes: Shape[] }

/** Small drawings: `x0..x1 y0..y1 [xlabel|ylabel]: curve x**2 @1; dot a,a*a @2`. Numbers may use the sliders. */
export function figure(src: string, env: Env): Fig {
  const k = src.indexOf(':'), head = src.slice(0, k), num = (e: string) => Number(evaluate(e, env));
  const r = head.match(/^\s*(\S+?)\.\.(\S+)\s+(\S+?)\.\.(\S+)\s*(?:\[(.*?)\|(.*?)\])?\s*(bare)?\s*$/);
  if (!r) throw new Error('Đầu hình không hiểu: ' + head);
  const box: Fig['box'] = [num(r[1]), num(r[2]), num(r[3]), num(r[4])], shapes: Shape[] = [];
  const grid = (a: number, b: number, n = 160) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
  for (const raw of src.slice(k + 1).split(';')) {
    const m = raw.trim().match(/^(\w+) (.+?)(?: @(\d))?$/); if (!m) { if (raw.trim()) throw new Error('Nét vẽ không hiểu: ' + raw); continue; }
    const a = splitTop(m[2]), color = +(m[3] ?? 0), fn = (e: string, v = 'x') => evaluate(`(${v})=>(${e})`, env) as (x: number) => number;
    const pairs = (from = 0) => { const v = a.slice(from).map(num), o: [number, number][] = []; for (let i = 0; i + 1 < v.length; i += 2) o.push([v[i], v[i + 1]]); return o; };
    const add = (s: Omit<Shape, 'color'>) => shapes.push({ color, ...s });
    if (m[1] === 'curve') { const f = fn(a[0]); add({ kind: 'line', pts: grid(a[1] ? num(a[1]) : box[0], a[2] ? num(a[2]) : box[1]).map((x) => [x, f(x)]) }); }
    else if (m[1] === 'param') { const f = fn(a[0], 't'), g = fn(a[1], 't'); add({ kind: 'line', pts: grid(num(a[2]), num(a[3]), 300).map((t) => [f(t), g(t)]) }); }
    else if (m[1] === 'area') { const f = fn(a[0]), lo = num(a[1]), hi = num(a[2]), g = a[3] ? fn(a[3]) : () => 0; add({ kind: 'area', pts: [...grid(lo, hi).map((x): [number, number] => [x, f(x)]), ...grid(lo, hi).reverse().map((x): [number, number] => [x, g(x)])] }); }
    else if (m[1] === 'bars') { const f = fn(a[0], 'k'), w = a[3] ? num(a[3]) : 0.8; for (let i = num(a[1]); i <= num(a[2]); i++) { const y = f(i); add({ kind: 'area', pts: [[i - w / 2, 0], [i - w / 2, y], [i + w / 2, y], [i + w / 2, 0]] }); } }
    else if (m[1] === 'sum') { const f = fn(a[0]), lo = num(a[1]), n = num(a[3]), h = (num(a[2]) - lo) / n; for (let i = 0; i < n; i++) { const x = lo + i * h, y = f(x + h * (a[4] ? num(a[4]) : 0.5)); add({ kind: 'area', pts: [[x, 0], [x, y], [x + h, y], [x + h, 0]] }); } }
    else if (m[1] === 'dots') { const f = fn(a[0], 'k'); for (let i = num(a[1]); i <= num(a[2]); i++) add({ kind: 'dot', pts: [[i, f(i)]], r: 5 }); }
    else if (m[1] === 'text') add({ kind: 'text', pts: [[num(a[0]), num(a[1])]], text: String(evaluate(a.slice(2).join(', '), env)) });
    else if (m[1] === 'circle') { const [x, y, q] = a.map(num); add({ kind: 'line', pts: grid(0, 2 * Math.PI, 90).map((t) => [x + q * Math.cos(t), y + q * Math.sin(t)]) }); }
    else if (['line', 'dash', 'vec', 'poly', 'dot'].includes(m[1])) add({ kind: m[1] === 'poly' ? 'area' : m[1], pts: pairs() });
    else throw new Error('Không có nét ' + m[1]);
  }
  return { box, xl: r[5] ?? '', yl: r[6] ?? '', axes: !r[7], shapes };
}

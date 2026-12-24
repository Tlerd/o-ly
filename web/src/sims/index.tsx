// Registry of simulations. scripts/check.ts reads the ids from the two-space-indented keys below.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import * as L from '../../../server/mathlib.ts';
import { compile, fnOf } from '../expr';
import { Text } from '../ui';
import { K, Plot, frac, num, type Fn, type View } from './plot';
import type { Stage } from './three';

type Vals = Record<string, number>; type Strs = Record<string, string>;
/** label, min, max, step, default */
type Param = [string, number, number, number, number];
interface Sim {
  title: string; view?: View | ((c: any, v: Vals) => View); equal?: boolean; three?: boolean; play?: string; seed?: string;
  params?: Record<string, Param> | ((c: any) => Record<string, Param>);
  /** Formulas the learner can edit: label, default */
  fields?: Record<string, [string, string]>;
  choices?: Record<string, [string, string, Record<string, string>]>;
  drag?: (x: number, y: number, v: Vals, s: Strs, c: any) => Vals;
  draw?: (p: Plot, v: Vals, s: Strs, c: any) => string;
}
const Z = () => 0, YEL = 'rgb(255 217 90 / .35)', BLU = 'rgb(143 211 255 / .35)', PIN = 'rgb(255 169 188 / .45)';
const drag = (...names: string[]) => (x: number, y: number) => Object.fromEntries(names.map((n, i) => [n, [x, y][i]]));
const gauss = (r: () => number) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
const texM = (m: number[][]) => `\\begin{bmatrix}${m.map((r) => r.map((x) => num(x, 2)).join('&')).join('\\\\')}\\end{bmatrix}`;
function histogram(p: Plot, xs: number[], lo: number, hi: number, bins: number, fill: string, density = true) {
  const w = (hi - lo) / bins, n = Array(bins).fill(0); for (const x of xs) { const i = Math.floor((x - lo) / w); if (i >= 0 && i < bins) n[i]++; }
  n.forEach((k, i) => k && p.rect(lo + i * w, 0, lo + (i + 1) * w, density ? k / xs.length / w : k, fill, K.dim));
  return n as number[];
}
const tangent = (p: Plot, f: Fn, x: number, h: number) => {
  const m = L.D(f, x), y = f(x);
  p.fn(f, K.chalk, 3); p.fn((t) => y + m * (t - x), K.yellow, 2.5);
  if (h > 0.001) { const k = (f(x + h) - y) / h; p.fn((t) => y + k * (t - x), K.pink, 2); p.dot(x + h, f(x + h), K.pink); p.line(x, y, x + h, y, K.dim, 1.5, [5, 4]); p.line(x + h, y, x + h, f(x + h), K.dim, 1.5, [5, 4]); }
  p.dot(x, y, K.yellow, 8);
  return m;
};

interface Dist { p: Record<string, Param>; f: (x: number, v: Vals) => number; F: (x: number, v: Vals) => number; view: (v: Vals) => [number, number]; mean: (v: Vals) => number; sd: (v: Vals) => number; int?: boolean }
const DIST: Record<string, Dist> = {
    normal: { p: { m: ['Trung bình μ', -3, 3, 0.1, 0], s: ['Độ lệch chuẩn σ', 0.3, 3, 0.1, 1] }, f: (x, v) => L.phi((x - v.m) / v.s) / v.s, F: (x, v) => L.Phi((x - v.m) / v.s), view: () => [-7, 7], mean: (v) => v.m, sd: (v) => v.s },
    uniform: { p: { l: ['Đầu trái', 0, 4, 0.5, 1], r: ['Đầu phải', 5, 10, 0.5, 7] }, f: (x, v) => (x >= v.l && x <= v.r ? 1 / (v.r - v.l) : 0), F: (x, v) => Math.min(1, Math.max(0, (x - v.l) / (v.r - v.l))), view: () => [-1, 11], mean: (v) => (v.l + v.r) / 2, sd: (v) => (v.r - v.l) / Math.sqrt(12) },
    exp: { p: { l: ['Tốc độ λ', 0.1, 2, 0.05, 0.5] }, f: (x, v) => (x < 0 ? 0 : v.l * Math.exp(-v.l * x)), F: (x, v) => (x < 0 ? 0 : 1 - Math.exp(-v.l * x)), view: () => [-0.5, 12], mean: (v) => 1 / v.l, sd: (v) => 1 / v.l },
    gamma: { p: { r: ['Hình dạng r', 0.5, 10, 0.5, 3], l: ['Tốc độ λ', 0.2, 2, 0.1, 1] }, f: (x, v) => (x <= 0 ? 0 : Math.exp(v.r * Math.log(v.l) + (v.r - 1) * Math.log(x) - v.l * x - L.lgamma(v.r))), F: (x, v) => L.gammaP(v.r, v.l * x), view: () => [-0.5, 16], mean: (v) => v.r / v.l, sd: (v) => Math.sqrt(v.r) / v.l },
    weibull: { p: { b: ['Hình dạng β', 0.5, 5, 0.1, 2], d: ['Tỉ lệ δ', 0.5, 5, 0.1, 3] }, f: (x, v) => (x <= 0 ? 0 : (v.b / v.d) * (x / v.d) ** (v.b - 1) * Math.exp(-((x / v.d) ** v.b))), F: (x, v) => (x <= 0 ? 0 : 1 - Math.exp(-((x / v.d) ** v.b))), view: () => [-0.3, 10], mean: (v) => v.d * L.gamma(1 + 1 / v.b), sd: (v) => v.d * Math.sqrt(L.gamma(1 + 2 / v.b) - L.gamma(1 + 1 / v.b) ** 2) },
    lognormal: { p: { m: ['θ', -1, 2, 0.1, 0.5], s: ['ω', 0.2, 1.5, 0.05, 0.5] }, f: (x, v) => (x <= 0 ? 0 : L.phi((Math.log(x) - v.m) / v.s) / (x * v.s)), F: (x, v) => (x <= 0 ? 0 : L.Phi((Math.log(x) - v.m) / v.s)), view: () => [-0.3, 12], mean: (v) => Math.exp(v.m + v.s ** 2 / 2), sd: (v) => Math.exp(v.m + v.s ** 2 / 2) * Math.sqrt(Math.exp(v.s ** 2) - 1) },
    beta: { p: { p: ['α', 0.5, 10, 0.5, 2], q: ['β', 0.5, 10, 0.5, 4] }, f: (x, v) => (x <= 0 || x >= 1 ? 0 : Math.exp(L.lgamma(v.p + v.q) - L.lgamma(v.p) - L.lgamma(v.q) + (v.p - 1) * Math.log(x) + (v.q - 1) * Math.log(1 - x))), F: (x, v) => L.betaI(x, v.p, v.q), view: () => [-0.05, 1.05], mean: (v) => v.p / (v.p + v.q), sd: (v) => Math.sqrt((v.p * v.q) / (v.p + v.q) ** 2 / (v.p + v.q + 1)) },
    t: { p: { k: ['Bậc tự do', 1, 40, 1, 4] }, f: (x, v) => Math.exp(L.lgamma((v.k + 1) / 2) - L.lgamma(v.k / 2)) / Math.sqrt(v.k * Math.PI) * (1 + x * x / v.k) ** (-(v.k + 1) / 2), F: (x, v) => L.tcdf(x, v.k), view: () => [-6, 6], mean: () => 0, sd: (v) => (v.k > 2 ? Math.sqrt(v.k / (v.k - 2)) : Infinity) },
    chi2: { p: { k: ['Bậc tự do', 1, 30, 1, 5] }, f: (x, v) => (x <= 0 ? 0 : Math.exp((v.k / 2 - 1) * Math.log(x) - x / 2 - (v.k / 2) * Math.LN2 - L.lgamma(v.k / 2))), F: (x, v) => L.chi2cdf(x, v.k), view: () => [-1, 45], mean: (v) => v.k, sd: (v) => Math.sqrt(2 * v.k) },
    f: { p: { u: ['Bậc tự do tử', 1, 20, 1, 4], w: ['Bậc tự do mẫu', 5, 60, 1, 20] }, f: (x, v) => (x <= 0 ? 0 : Math.exp(L.lgamma((v.u + v.w) / 2) - L.lgamma(v.u / 2) - L.lgamma(v.w / 2) + (v.u / 2) * Math.log(v.u / v.w) + (v.u / 2 - 1) * Math.log(x) - ((v.u + v.w) / 2) * Math.log(1 + (v.u * x) / v.w))), F: (x, v) => L.Fcdf(x, v.u, v.w), view: () => [-0.2, 6], mean: (v) => v.w / (v.w - 2), sd: (v) => (v.w > 4 ? Math.sqrt((2 * v.w ** 2 * (v.u + v.w - 2)) / (v.u * (v.w - 2) ** 2 * (v.w - 4))) : Infinity) },
    binom: { p: { n: ['Số lần thử n', 1, 40, 1, 10], p: ['Xác suất p', 0.02, 0.98, 0.02, 0.3] }, f: (k, v) => L.binom(k, v.n, v.p), F: Z, view: (v) => [-1, Math.max(10, v.n) + 1], mean: (v) => v.n * v.p, sd: (v) => Math.sqrt(v.n * v.p * (1 - v.p)), int: true },
    poisson: { p: { l: ['Trung bình λ', 0.5, 20, 0.5, 4] }, f: (k, v) => (k < 0 ? 0 : L.pois(k, v.l)), F: Z, view: () => [-1, 35], mean: (v) => v.l, sd: (v) => Math.sqrt(v.l), int: true },
    geom: { p: { p: ['Xác suất p', 0.05, 0.95, 0.05, 0.3] }, f: (k, v) => (k < 1 ? 0 : v.p * (1 - v.p) ** (k - 1)), F: Z, view: () => [0, 21], mean: (v) => 1 / v.p, sd: (v) => Math.sqrt(1 - v.p) / v.p, int: true },
    negbin: { p: { r: ['Số lần thành công r', 1, 8, 1, 3], p: ['Xác suất p', 0.1, 0.9, 0.05, 0.4] }, f: (k, v) => (k < v.r ? 0 : L.C(k - 1, v.r - 1) * v.p ** v.r * (1 - v.p) ** (k - v.r)), F: Z, view: () => [0, 41], mean: (v) => v.r / v.p, sd: (v) => Math.sqrt(v.r * (1 - v.p)) / v.p, int: true },
    hyper: { p: { N: ['Cỡ lô N', 20, 100, 5, 50], K: ['Số phế phẩm K', 1, 20, 1, 10], n: ['Số lấy ra n', 1, 20, 1, 8] }, f: (k, v) => (k < 0 ? 0 : L.hyper(k, v.N, v.K, v.n)), F: Z, view: () => [-1, 21], mean: (v) => (v.n * v.K) / v.N, sd: (v) => Math.sqrt(((v.n * v.K) / v.N) * (1 - v.K / v.N) * ((v.N - v.n) / (v.N - 1))), int: true },
};
const distY = (d: Dist, v: Vals): View => { const [a, b] = d.view(v); let m = 0; for (let i = 0; i <= 200; i++) { const x = a + ((b - a) * i) / 200; m = Math.max(m, d.f(d.int ? Math.round(x) : x, v)); } return [a, b, -0.09 * Math.min(m, 3), 1.15 * Math.min(m, 3)]; };
const SERIES: Record<string, [string, Fn, (n: number) => number, string]> = {
    sin: ['\\sin x', Math.sin, (n) => (n % 2 ? (-1) ** ((n - 1) / 2) / L.fact(n) : 0), 'mọi x'], cos: ['\\cos x', Math.cos, (n) => (n % 2 ? 0 : (-1) ** (n / 2) / L.fact(n)), 'mọi x'], exp: ['e^x', Math.exp, (n) => 1 / L.fact(n), 'mọi x'],
    ln: ['\\ln(1+x)', (x) => Math.log(1 + x), (n) => (n ? (-1) ** (n + 1) / n : 0), '-1 < x ≤ 1'], geo: ['\\frac{1}{1-x}', (x) => 1 / (1 - x), () => 1, '-1 < x < 1'], atan: ['\\arctan x', Math.atan, (n) => (n % 2 ? (-1) ** ((n - 1) / 2) / n : 0), '-1 ≤ x ≤ 1'],
};
const WAVE: Record<string, [string, Fn, (k: number) => number]> = {
    square: ['Sóng vuông', (x) => (Math.sin(x) >= 0 ? 1 : -1), (k) => (k % 2 ? 4 / (Math.PI * k) : 0)], saw: ['Sóng răng cưa', (x) => x - 2 * Math.PI * Math.round(x / (2 * Math.PI)), (k) => (2 * (-1) ** (k + 1)) / k], tri: ['Sóng tam giác', (x) => (2 / Math.PI) * Math.asin(Math.sin(x)), (k) => (k % 2 ? (8 / Math.PI ** 2) * ((-1) ** ((k - 1) / 2) / k ** 2) : 0)],
};
/** Row reduction, one operation at a time. */
function rowSteps(m0: number[][]) {
  let m = m0.map((r) => [...r]), r = 0; const out: [string, number[][]][] = [['Ma trận ban đầu', m]];
  const push = (s: string) => { out.push([s, m]); };
  for (let c = 0; c < m[0].length - 1 && r < m.length; c++) {
    const p = m.findIndex((x, i) => i >= r && Math.abs(x[c]) > 1e-9); if (p < 0) continue;
    if (p !== r) { m = m.map((x, i) => (i === r ? m[p] : i === p ? m[r] : x)); push(`Đổi chỗ dòng ${r + 1} và dòng ${p + 1}`); }
    const k = m[r][c]; if (Math.abs(k - 1) > 1e-9) { m = m.map((x, i) => (i === r ? x.map((y) => y / k) : x)); push(`Chia dòng ${r + 1} cho ${frac(k)}`); }
    for (let i = 0; i < m.length; i++) if (i !== r && Math.abs(m[i][c]) > 1e-9) { const q = m[i][c]; m = m.map((x, j) => (j === i ? x.map((y, t) => y - q * m[r][t]) : x)); push(`Dòng ${i + 1} ${q > 0 ? 'trừ' : 'cộng'} ${frac(Math.abs(q))} lần dòng ${r + 1}`); }
    r++;
  }
  return out;
}
const dataOf = (c: any): number[] => c.data ?? [4, 5, 5, 6, 6, 6, 7, 7, 8, 9, 12];
const sampler: Record<string, [string, (r: () => number) => number, number, number, [number, number]]> = {
    dice: ['Xúc xắc', (r) => 1 + Math.floor(6 * r()), 3.5, Math.sqrt(35 / 12), [0.5, 6.5]], uniform: ['Đều trên [0, 1]', (r) => r(), 0.5, Math.sqrt(1 / 12), [0, 1]], exp: ['Mũ, trung bình 1 (rất lệch)', (r) => -Math.log(1 - r()), 1, 1, [0, 4]], coin: ['Đồng xu lệch, p = 0.2', (r) => +(r() < 0.2), 0.2, 0.4, [-0.2, 1.2]],
};

const SIMS: Record<string, Sim> = {
  'hero': {
    title: 'Kéo điểm vàng. Con số bạn thấy là đạo hàm.', view: [-4.2, 4.2, -2.1, 2.6], params: { x: ['Vị trí điểm', -4, 4, 0.01, -1.2] }, drag: drag('x'),
    draw(p, v) { const m = tangent(p, (x) => 1.3 * Math.sin(x) + 0.08 * x * x, v.x, 0); return `Độ dốc của đường cong tại đây: $${num(m, 2)}$. ${Math.abs(m) < 0.06 ? 'Gần bằng 0: bạn đang ở đỉnh hoặc đáy.' : m > 0 ? 'Số dương: đường đang đi lên.' : 'Số âm: đường đang đi xuống.'}`; },
  },
  'graph': {
    title: 'Vặn tham số, xem đồ thị đổi', params: (c) => ({ ...(c.params ?? (c.f ? {} : { a: ['Biên độ a', -3, 3, 0.1, 2], b: ['Nhịp b', 0.2, 4, 0.1, 1] })), x: ['Điểm x', (c.view ?? [-6])[0], (c.view ?? [0, 6])[1], 0.01, c.x ?? 1] }), drag: drag('x'),
    draw(p, v, _s, c) { p.axes(); const cs = [K.chalk, K.yellow, K.blue, K.pink]; const out = ((c.f ?? ['a sin(b x)']) as string[]).map((s, i) => { const f = fnOf(s), g = (x: number) => f(x, { ...v, x }); p.fn(g, cs[i % 4], i ? 2 : 3); p.dot(v.x, g(v.x), cs[i % 4]); return `${c.names?.[i] ?? 'fgh'[i]}: $${num(g(v.x))}$`; }); return `Tại $x = ${num(v.x, 2)}$: ${out.join(', ')}.`; },
  },
  'tangent': {
    title: 'Từ cát tuyến đến tiếp tuyến', fields: { f: ['f(x) =', 'x^2/4'] }, params: (c) => ({ x: ['Điểm x', (c.view ?? [-5])[0], (c.view ?? [0, 5])[1], 0.01, 1], h: ['Khoảng cách h', 0, 3, 0.01, 1.5] }), drag: drag('x'), play: '-h',
    draw(p, v, s) { p.axes('x', 'y'); const f = fnOf(s.f), m = tangent(p, f, v.x, v.h); return `Độ dốc cát tuyến (hồng): $${v.h > 0.001 ? num((f(v.x + v.h) - f(v.x)) / v.h) : num(m)}$. Độ dốc tiếp tuyến (vàng): $f'(${num(v.x, 2)}) = ${num(m)}$.`; },
  },
  'derivative': {
    title: 'Đồ thị của hàm và của đạo hàm', fields: { f: ['f(x) =', 'x^3/6 - x'] }, params: (c) => ({ x: ['Điểm x', (c.view ?? [-5])[0], (c.view ?? [0, 5])[1], 0.01, 1] }), drag: drag('x'),
    draw(p, v, s) { p.axes(); const f = fnOf(s.f), d = (x: number) => L.D(f, x); p.fn(d, K.pink, 2); p.line(v.x, f(v.x), v.x, d(v.x), K.dim, 1, [4, 4]); tangent(p, f, v.x, 0); p.dot(v.x, d(v.x), K.pink); return `Trắng: $f$, hồng: $f'$. Tại $x=${num(v.x, 2)}$: $f=${num(f(v.x))}$, $f'=${num(d(v.x))}$, $f''=${num(L.D2(f, v.x))}$.`; },
  },
  'limit': {
    title: 'Tiến lại gần từ hai phía', fields: { f: ['f(x) =', '(x^2-1)/(x-1)'] }, params: { h: ['Còn cách a bao xa', 0.001, 2, 0.001, 1.5] }, play: '-h',
    draw(p, v, s, c) { p.axes(); const f = fnOf(s.f), a = c.a ?? 1; p.fn(f, K.chalk, 3); p.line(a, p.v[2], a, p.v[3], K.dim, 1, [4, 4]); for (const [x, col] of [[a - v.h, K.blue], [a + v.h, K.pink]] as [number, string][]) { p.dot(x, f(x), col); p.line(x, 0, x, f(x), col, 1, [3, 3]); } if (!Number.isFinite(f(a))) { const y = L.lim(f, a); if (Math.abs(f(a - 1e-4) - f(a + 1e-4)) < 0.01) p.dot(a, y, K.yellow, 6, true); } return `Bên trái: $f(${num(a - v.h)}) = ${num(f(a - v.h), 4)}$. Bên phải: $f(${num(a + v.h)}) = ${num(f(a + v.h), 4)}$.`; },
  },
  'epsilon': {
    title: 'Trò chơi epsilon và delta', fields: { f: ['f(x) =', 'x^2/2'] }, params: { e: ['Sai số cho phép ε', 0.05, 1.5, 0.01, 0.8] },
    draw(p, v, s, c) { p.axes(); const f = fnOf(s.f), a = c.a ?? 2, l = L.lim(f, a); let d = 0; while (d < 3 && Math.abs(f(a + d) - l) < v.e && Math.abs(f(a - d) - l) < v.e) d += 0.002; p.rect(p.v[0], l - v.e, p.v[1], l + v.e, BLU); p.rect(a - d, p.v[2], a + d, p.v[3], YEL); p.fn(f, K.chalk, 3); p.dot(a, l); return `Đối thủ đưa $\\varepsilon = ${num(v.e, 2)}$. Bạn đáp $\\delta \\approx ${num(d, 2)}$: mọi $x$ trong dải vàng cho $f(x)$ nằm trong dải xanh.`; },
  },
  'unit-circle': {
    title: 'Vòng tròn đơn vị', equal: true, view: [-1.6, 5.2, -1.5, 1.5], params: { t: ['Góc (độ)', 0, 360, 1, 40] }, play: 't',
    drag: (x, y) => ({ t: Math.round(((Math.atan2(y, x) * 180) / Math.PI + 360) % 360) }),
    draw(p, v) { const t = (v.t * Math.PI) / 180, x = Math.cos(t), y = Math.sin(t), k = 3.4 / 360, o = 1.6; p.axes('', '', false); p.curve(Math.cos, Math.sin, 0, 7, K.chalk, 2); p.line(0, 0, x, y, K.yellow, 3); p.line(x, 0, x, y, K.pink, 3); p.line(0, 0, x, 0, K.blue, 3); p.fn((u) => Math.sin(((u - o) / k * Math.PI) / 180), K.pink, 2, o, o + 3.4); p.fn((u) => Math.cos(((u - o) / k * Math.PI) / 180), K.blue, 2, o, o + 3.4); p.line(x, y, o + v.t * k, y, K.dim, 1, [4, 4]); p.dot(o + v.t * k, y, K.pink); p.dot(o + v.t * k, x, K.blue); p.dot(x, y, K.yellow, 8); return `Góc $${v.t}^\\circ = ${num(t)}$ rad. Hồng: $\\sin = ${num(y)}$. Xanh: $\\cos = ${num(x)}$.`; },
  },
  'newton': {
    title: 'Phương pháp Newton', fields: { f: ['f(x) =', 'x^2 - 2'] }, params: (c) => ({ x: ['Điểm bắt đầu', (c.view ?? [-1])[0], (c.view ?? [0, 5])[1], 0.01, 3.5], n: ['Số bước', 0, 8, 1, 2] }), view: [-1, 5, -4, 14], drag: drag('x'), play: 'n',
    draw(p, v, s) { p.axes(); const f = fnOf(s.f); p.fn(f, K.chalk, 3); let x = v.x; for (let i = 0; i < v.n; i++) { const y = f(x), n = x - y / L.D(f, x); p.line(x, 0, x, y, K.dim, 1, [4, 4]); p.line(x, y, n, 0, i % 2 ? K.pink : K.yellow, 2); p.dot(x, y, K.blue, 4); x = n; } p.dot(v.x, 0, K.yellow); p.dot(x, 0, K.pink); return `Sau ${v.n} bước: $x = ${num(x, 8)}$, $f(x) = ${num(f(x), 8)}$.`; },
  },
  'ladder': {
    title: 'Chiếc thang trượt', equal: true, view: [-1, 8, -0.6, 5.6], params: { x: ['Chân thang cách tường (m)', 0.2, 4.95, 0.01, 1.5] }, play: 'x', drag: drag('x'),
    draw(p, v) { const y = Math.sqrt(25 - v.x ** 2); p.line(0, 0, 0, 5.6, K.chalk, 4); p.line(-1, 0, 8, 0, K.chalk, 4); p.line(v.x, 0, 0, y, K.yellow, 6); p.arrow(v.x, 0, v.x + 1, 0, K.blue); p.arrow(0, y, 0, Math.max(0, y - v.x / y), K.pink); p.text('5 m', v.x / 2, y / 2, K.yellow, 'left', 16, 10, -6); return `Chân thang chạy đều $1$ m/s. Đỉnh thang ở độ cao $${num(y, 2)}$ m, tụt với tốc độ $${num(v.x / y, 2)}$ m/s.`; },
  },
  'riemann': {
    title: 'Cộng những cột mỏng', fields: { f: ['f(x) =', 'x^2/4 + 1'] }, view: [-0.5, 5, -0.8, 6], params: { n: ['Số cột n', 1, 60, 1, 6] }, play: 'n', choices: { m: ['Lấy chiều cao ở', 'mid', { left: 'Mép trái', right: 'Mép phải', mid: 'Chính giữa', trap: 'Hình thang', simpson: 'Simpson (n chẵn)' }] },
    draw(p, v, s, c) {
      const f = fnOf(s.f), a = c.a ?? 0, b = c.b ?? 4, n = s.m === 'simpson' ? Math.max(2, v.n - (v.n % 2)) : v.n, h = (b - a) / n; p.axes(); let t = 0;
      for (let i = 0; i < n; i++) { const x = a + i * h, col = i % 2 ? YEL : BLU; if (s.m === 'trap') { t += (h * (f(x) + f(x + h))) / 2; p.path([[x, 0], [x, f(x)], [x + h, f(x + h)], [x + h, 0]], K.dim, 1, col); } else if (s.m === 'simpson') { if (i % 2) continue; const m = x + h, A = f(x), B = f(m), C = f(x + 2 * h); t += (h / 3) * (A + 4 * B + C); const q = (u: number) => { const z = (u - m) / h; return B + ((C - A) / 2) * z + ((A + C) / 2 - B) * z * z; }; p.area(q, Z, x, x + 2 * h, (i / 2) % 2 ? YEL : BLU); } else { const y = f(s.m === 'left' ? x : s.m === 'right' ? x + h : x + h / 2); t += h * y; p.rect(x, 0, x + h, y, col, K.dim); } }
      p.fn(f, K.chalk, 3); const e = L.I(f, a, b); return `Tổng: $${num(t, 4)}$. Tích phân đúng: $${num(e, 4)}$. Sai số: $${num(Math.abs(t - e), 5)}$.`;
    },
  },
  'ftc': {
    title: 'Diện tích tích lũy', fields: { f: ['f(t) =', 'sin(t) + 0.5'] }, view: [-0.5, 8, -2, 4.5], params: (c) => ({ x: ['Mép phải x', c.a ?? 0, (c.view ?? [0, 8])[1], 0.01, 2] }), drag: (x, _y, _v, _s, c) => ({ x: Math.max(c.a ?? 0, x) }), play: 'x',
    draw(p, v, s, c) { const f = fnOf(s.f, 't'), a = c.a ?? 0; p.axes('t'); p.area(f, Z, a, v.x, YEL); p.fn(f, K.chalk, 3); const pts: [number, number][] = [[a, 0]]; let A = 0; const n = 200, h = (v.x - a) / n; for (let i = 0; i < n; i++) { A += (h * (f(a + i * h) + 4 * f(a + (i + 0.5) * h) + f(a + (i + 1) * h))) / 6; pts.push([a + (i + 1) * h, A]); } p.path(pts, K.pink, 3); p.dot(v.x, A, K.pink); p.dot(v.x, f(v.x)); return `Diện tích vàng: $F(x) = ${num(A)}$ (đường hồng). Độ dốc của đường hồng tại đây: $F'(x) = f(x) = ${num(f(v.x))}$.`; },
  },
  'area': {
    title: 'Phần kẹp giữa hai đường', fields: { f: ['f(x) =', 'x + 2'], g: ['g(x) =', 'x^2'] }, view: [-3, 4, -1, 6], params: (c) => ({ x: ['Vị trí lát cắt', c.a ?? -1, c.b ?? 2, 0.01, c.x ?? 0.5] }), drag: (x, _y, _v, _s, c) => ({ x: Math.min(c.b ?? 2, Math.max(c.a ?? -1, x)) }),
    draw(p, v, s, c) { const f = fnOf(s.f), g = fnOf(s.g), a = c.a ?? -1, b = c.b ?? 2; p.axes(); p.area(f, g, a, b, YEL); p.fn(f, K.chalk, 3); p.fn(g, K.blue, 3); p.line(v.x, f(v.x), v.x, g(v.x), K.pink, 5); return `Lát cắt cao $${num(Math.abs(f(v.x) - g(v.x)))}$. Cộng mọi lát từ $${num(a)}$ đến $${num(b)}$: diện tích $${num(L.I((x) => Math.abs(f(x) - g(x)), a, b))}$.`; },
  },
  'arc': {
    title: 'Đo đường cong bằng đoạn thẳng', fields: { f: ['f(x) =', '2 sin(x) + 2'] }, view: [-0.5, 7, -0.6, 5], params: { n: ['Số đoạn n', 1, 40, 1, 3] }, play: 'n',
    draw(p, v, s, c) { const f = fnOf(s.f), a = c.a ?? 0, b = c.b ?? 6, pts = L.range(0, v.n).map((i) => [a + ((b - a) * i) / v.n, f(a + ((b - a) * i) / v.n)] as [number, number]); p.axes(); p.fn(f, K.dim, 3, a, b); p.path(pts, K.yellow, 2.5); pts.forEach((q) => p.dot(q[0], q[1], K.yellow, 4)); let t = 0; for (let i = 1; i < pts.length; i++) t += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return `Đường gấp khúc dài $${num(t, 4)}$. Đường cong dài $${num(L.I((x) => Math.hypot(1, L.D(f, x)), a, b), 4)}$.`; },
  },
  'centroid': {
    title: 'Điểm thăng bằng', fields: { f: ['f(x) =', '4 - x^2/4'] }, view: [-0.8, 5, -0.8, 5], params: { b: ['Mép phải', 0.5, 4, 0.05, 4] },
    draw(p, v, s) { const f = fnOf(s.f), A = L.I(f, 0, v.b), x = L.I((t) => t * f(t), 0, v.b) / A, y = L.I((t) => f(t) ** 2 / 2, 0, v.b) / A; p.axes(); p.area(f, Z, 0, v.b, YEL); p.fn(f, K.chalk, 3); p.line(x, p.v[2], x, p.v[3], K.dim, 1, [4, 4]); p.dot(x, y, K.pink, 8); return `Diện tích $${num(A)}$. Trọng tâm: $(${num(x)};\\ ${num(y)})$. Đỡ một ngón tay ở điểm hồng, tấm bìa nằm yên.`; },
  },
  'slope-field': {
    title: 'Trường hướng: thả một chiếc lá', fields: { f: ["y' = f(t, y) =", 'y (1 - y/4)'] }, view: [-0.5, 10, -1, 6], params: { y: ['Điểm bắt đầu y(0)', -1, 6, 0.05, 0.5], h: ['Bước Euler h', 0.1, 2, 0.1, 1] }, drag: (_x, y) => ({ y }),
    draw(p, v, s) {
      const g = compile(s.f), f = (t: number, y: number) => g({ t, y, x: t }); p.axes('t', 'y', false); const sx = p.w / (p.v[1] - p.v[0]), sy = p.h / (p.v[3] - p.v[2]);
      for (let px = 14; px < p.w; px += 28) for (let py = 14; py < p.h; py += 28) { const [t, y] = p.inv(px, py), m = f(t, y); if (!Number.isFinite(m)) continue; const a = Math.atan2(m * sy, sx), dx = (9 * Math.cos(a)) / sx, dy = (9 * Math.sin(a)) / sy; p.line(t - dx, y - dy, t + dx, y + dy, K.dim, 1.5); }
      const T = p.v[1], pts: [number, number][] = [[0, v.y]]; let y = v.y; const h = 0.02; for (let t = 0; t < T && Math.abs(y) < 1e3; t += h) { const a = f(t, y), b = f(t + h / 2, y + (h / 2) * a), c = f(t + h / 2, y + (h / 2) * b), d = f(t + h, y + h * c); y += (h / 6) * (a + 2 * b + 2 * c + d); pts.push([t + h, y]); }
      const e: [number, number][] = [[0, v.y]]; let z = v.y; for (let t = 0; t < T - 1e-9 && Math.abs(z) < 1e3; t += v.h) { z += v.h * f(t, z); e.push([t + v.h, z]); }
      p.path(pts, K.yellow, 3); p.path(e, K.pink, 2); e.forEach((q) => p.dot(q[0], q[1], K.pink, 3)); p.dot(0, v.y, K.yellow, 8);
      return `Vàng: nghiệm đi theo dòng. Hồng: Euler với bước $h=${num(v.h, 1)}$. Bước càng nhỏ, hai đường càng sát nhau.`;
    },
  },
  'series': {
    title: 'Cộng mãi thì đi đến đâu', fields: { a: ['aₙ =', '1/2^n'] }, params: { n: ['Số số hạng N', 1, 60, 1, 8] }, play: 'n', view: (c) => [-1, 62, ...((c.y ?? [-0.3, 2.3]) as [number, number])],
    draw(p, v, s, c) { const f = fnOf(s.a, 'n'), from = c.from ?? 1; p.axes('n', '', false); let S = 0; const pts: [number, number][] = []; for (let i = from; i < from + v.n; i++) { S += f(i); pts.push([i, S]); p.rect(i - 0.35, 0, i + 0.35, f(i), BLU); } if (c.mode !== 'sequence') { p.path(pts, K.yellow, 1.5); pts.forEach((q) => p.dot(q[0], q[1], K.yellow, 3.5)); } else pts.forEach((q) => p.dot(q[0], f(q[0]), K.yellow, 4)); const k = from + v.n - 1; return c.mode === 'sequence' ? `$a_{${k}} = ${num(f(k), 6)}$` : `Số hạng (xanh): $a_{${k}} = ${num(f(k), 6)}$. Tổng riêng (vàng): $S_{${k}} = ${num(S, 6)}$.`; },
  },
  'taylor': {
    title: 'Đa thức bắt chước hàm số', view: [-7, 7, -4, 4], params: { n: ['Bậc n', 0, 21, 1, 3], x: ['Điểm x', -7, 7, 0.01, 1] }, play: 'n', drag: drag('x'), choices: { k: ['Hàm', 'sin', { sin: 'sin x', cos: 'cos x', exp: 'e^x', ln: 'ln(1+x)', geo: '1/(1-x)', atan: 'arctan x' }] },
    draw(p, v, s) { const [name, f, a, ok] = SERIES[s.k], T = (x: number) => L.S((i) => a(i) * x ** i, 0, v.n); p.axes(); p.fn(f, K.chalk, 3); p.fn(T, K.yellow, 2.5); p.dot(v.x, T(v.x)); return `$${name}$ tại $x=${num(v.x, 2)}$: giá trị đúng $${num(f(v.x), 5)}$, đa thức bậc ${v.n} cho $${num(T(v.x), 5)}$. Chuỗi hội tụ với ${ok}.`; },
  },
  'param': {
    title: 'Con kiến bò theo thời gian', equal: true, fields: { x: ['x(t) =', 't - sin(t)'], y: ['y(t) =', '1 - cos(t)'] }, view: [-1, 14, -2, 4], params: (c) => ({ t: ['Thời gian t', c.t0 ?? 0, c.t1 ?? 12.56, 0.01, c.t ?? 4] }), play: 't',
    draw(p, v, s, c) { const x = fnOf(s.x, 't'), y = fnOf(s.y, 't'), a = L.D(x, v.t), b = L.D(y, v.t); p.axes(); p.curve(x, y, c.t0 ?? 0, c.t1 ?? 12.56, K.dim, 1.5); p.curve(x, y, c.t0 ?? 0, v.t, K.chalk, 3); p.arrow(x(v.t), y(v.t), x(v.t) + a, y(v.t) + b, K.pink); p.dot(x(v.t), y(v.t), K.yellow, 8); return `Vị trí $(${num(x(v.t), 2)};\\ ${num(y(v.t), 2)})$. Vận tốc (hồng) $(${num(a, 2)};\\ ${num(b, 2)})$, tốc độ $${num(Math.hypot(a, b), 2)}$.`; },
  },
  'polar': {
    title: 'Radar quét một vòng', equal: true, fields: { r: ['r(t) =', '1 + cos(t)'] }, view: [-3, 3, -2.2, 2.2], params: (c) => ({ t: ['Góc t', 0, c.t1 ?? 6.283, 0.01, c.t ?? 2] }), play: 't',
    draw(p, v, s) { const r = fnOf(s.r, 't'), x = (t: number) => r(t) * Math.cos(t), y = (t: number) => r(t) * Math.sin(t); p.axes(); p.path([[0, 0], ...L.range(0, 200).map((i) => [x((v.t * i) / 200), y((v.t * i) / 200)] as [number, number])], '', 0, YEL); p.curve(x, y, 0, v.t, K.chalk, 3); p.line(0, 0, x(v.t), y(v.t), K.pink, 2.5); p.dot(x(v.t), y(v.t)); return `$r = ${num(r(v.t))}$. Diện tích đã quét: $\\frac12\\int r^2\\,dt = ${num(L.I((t) => r(t) ** 2 / 2, 0, v.t))}$.`; },
  },
  'conic': {
    title: 'Một công thức, ba đường conic', equal: true, view: [-6, 6, -3.6, 3.6], params: { e: ['Tâm sai e', 0, 2, 0.01, 0.6] },
    draw(p, v) { p.axes(); const r = (t: number) => { const q = 1 + v.e * Math.cos(t); return q > 0.02 ? 1.2 / q : NaN; }; p.curve((t) => r(t) * Math.cos(t), (t) => r(t) * Math.sin(t), -Math.PI, Math.PI, K.chalk, 3, 1500); p.dot(0, 0, K.yellow, 8); const d = v.e > 0.05 ? 1.2 / v.e : NaN; if (d < 9) p.line(d, -9, d, 9, K.pink, 2, [6, 5]); return `$e = ${num(v.e, 2)}$: ${v.e < 0.005 ? 'đường tròn' : v.e < 0.995 ? 'elip' : v.e < 1.005 ? 'parabol' : 'hyperbol (một nhánh)'}. Điểm vàng là tiêu điểm${d < 9 ? ', đường hồng là đường chuẩn' : ''}.`; },
  },
  'fourier': {
    title: 'Cộng sóng tròn thành sóng góc cạnh', view: [-7, 7, -2.2, 2.2], params: { n: ['Số sóng N', 1, 40, 1, 3] }, play: 'n', choices: { k: ['Tín hiệu', 'square', { square: 'Sóng vuông', saw: 'Răng cưa', tri: 'Tam giác' }] },
    draw(p, v, s) { const [, f, b] = WAVE[s.k], k = s.k === 'saw' ? 0.5 : 1; p.axes(); p.fn((x) => k * f(x), K.dim, 2); for (let i = 1; i <= Math.min(v.n, 5); i++) if (b(i)) p.fn((x) => k * b(i) * Math.sin(i * x), 'rgb(143 211 255 / .45)', 1.2); const g = (x: number) => L.S((i) => b(i) * Math.sin(i * x), 1, v.n); p.fn((x) => k * g(x), K.yellow, 2.5); return `Sai số bình phương trung bình: $${num(L.S((i) => ((f(-3.14 + i * 0.0314) - g(-3.14 + i * 0.0314)) ** 2) / 200, 0, 199), 4)}$. Mỗi sóng mới làm nó nhỏ đi.`; },
  },
  'solid': { title: 'Vật thể tròn xoay', three: true, fields: { f: ['f(x) =', 'sqrt(x)'] }, params: { n: ['Số lát', 1, 30, 1, 6], turn: ['Góc quay (độ)', 1, 360, 1, 360] }, play: 'turn' },
  'planes': { title: 'Ba mặt phẳng, một hệ phương trình', three: true, params: { d: ['Đẩy mặt hồng', -3, 3, 0.1, 0] } },
  'space': { title: 'Vectơ trong không gian', three: true, params: { a: ['u₁', -3, 3, 0.1, 2], b: ['u₂', -3, 3, 0.1, 0], c: ['u₃', -3, 3, 0.1, 0.5] } },
  'surface': { title: 'Mặt cong z = f(x, y)', three: true, fields: { f: ['f(x, y) =', 'x^2 - y^2'] }, params: (c) => ({ ...(c.params ?? {}), x: ['x', -(c.r ?? 2), c.r ?? 2, 0.05, c.at?.[0] ?? 1], y: ['y', -(c.r ?? 2), c.r ?? 2, 0.05, c.at?.[1] ?? 0.5] }) },
  'helix': { title: 'Vòng tròn quay vẽ ra sóng', three: true, params: (c) => ({ t: ['Thời gian t', 0, Number((2 * Math.PI * (c.turns ?? 2)).toFixed(2)), 0.01, c.t ?? 8], ...(c.n ? { n: ['Số vòng tròn', 1, 12, 1, c.n] as Param } : {}) }), play: 't' },
  'cube': { title: 'Ma trận 3×3 bóp méo không gian', three: true, params: { q: ['Quay quanh z (độ)', 0, 360, 1, 40], x: ['Kéo theo x', -1.5, 2, 0.05, 1.4], y: ['Kéo theo y', -1.5, 2, 0.05, 0.7], z: ['Kéo theo z', -1.5, 2, 0.05, 1.2], k: ['Xô nghiêng', -1, 1, 0.05, 0] }, play: 'q' },
  'gnomon': {
    title: 'Lát sân vuông bằng những chữ L', equal: true, view: (_c, v) => [-0.06 * v.n - 0.3, v.n * 1.6 + 0.8, -0.06 * v.n - 0.3, v.n * 1.06 + 0.3], params: { n: ['Số lớp n', 1, 12, 1, 5] }, play: 'n',
    draw(p, v) { for (let k = 0; k < v.n; k++) { const f = [YEL, BLU, PIN][k % 3]; for (let i = 0; i <= k; i++) { p.rect(k, i, k + 1, i + 1, f, K.dim); if (i < k) p.rect(i, k, i + 1, k + 1, f, K.dim); } } return `$${v.n < 6 ? L.range(1, v.n).map((k) => 2 * k - 1).join('+') : `1+3+5+\\dots+${2 * v.n - 1}`}=${v.n}^2=${v.n * v.n}$. Lớp ngoài cùng có $${2 * v.n - 1}$ ô.`; },
  },
  'lines': {
    title: 'Hai phương trình, hai đường thẳng', equal: true, view: [-6, 6, -4, 4], params: { a: ['a trong ax + by = c', -3, 3, 0.5, 1], b: ['b', -3, 3, 0.5, 1], c: ['c', -6, 6, 0.5, 3], d: ['d trong dx + ey = f', -3, 3, 0.5, 1], e: ['e', -3, 3, 0.5, -1], f: ['f', -6, 6, 0.5, 1] },
    draw(p, v) { p.axes('x', 'y'); const l = (a: number, b: number, c: number, col: string) => { const n = a * a + b * b; if (n) p.line((a * c) / n - 20 * b, (b * c) / n + 20 * a, (a * c) / n + 20 * b, (b * c) / n - 20 * a, col, 3); }; l(v.a, v.b, v.c, K.yellow); l(v.d, v.e, v.f, K.blue); const D = v.a * v.e - v.b * v.d; if (Math.abs(D) > 1e-9) { const x = (v.c * v.e - v.b * v.f) / D, y = (v.a * v.f - v.c * v.d) / D; p.dot(x, y, K.pink, 8); return `Một nghiệm: $(${num(x)};\\ ${num(y)})$. Định thức $${num(D)}$.`; } const same = L.rank([[v.a, v.b, v.c], [v.d, v.e, v.f]]) === L.rank([[v.a, v.b], [v.d, v.e]]); return same ? 'Hai đường trùng nhau: vô số nghiệm.' : 'Hai đường song song: vô nghiệm.'; },
  },
  'gauss': {
    title: 'Khử Gauss từng bước', view: [0, 10, 0, 6], params: (c) => ({ k: ['Bước', 0, rowSteps(c.A ?? [[1, 1, 1, 6], [2, 3, 1, 11], [1, -1, 2, 5]]).length - 1, 1, 0] }), play: 'k',
    draw(p, v, _s, c) { const st = rowSteps(c.A ?? [[1, 1, 1, 6], [2, 3, 1, 11], [1, -1, 2, 5]]), [t, m] = st[Math.min(v.k, st.length - 1)], prev = st[Math.max(0, v.k - 1)][1], R = m.length, C = m[0].length, dx = Math.min(1.7, 8 / C), x0 = 5 - (dx * (C - 1)) / 2, dy = Math.min(1.3, 4.6 / R), y0 = 3 + (dy * (R - 1)) / 2, z = Math.min(26, p.w / 17); m.forEach((r, i) => r.forEach((x, j) => p.text(frac(x), x0 + j * dx, y0 - i * dy, Math.abs(x - prev[i][j]) > 1e-9 ? K.yellow : K.chalk, 'center', z, 0, z / 3))); const b = c.bar ?? 1, X = x0 + (C - b - 0.5) * dx; p.line(X, y0 + dy / 2, X, y0 - (R - 0.5) * dy, K.dim, 1.5); return `Bước ${v.k}: ${t}. Số vừa đổi có màu vàng.`; },
  },
  'transform': {
    title: 'Ma trận bóp méo mặt phẳng', equal: true, view: [-5, 5, -3.2, 3.2], params: { a: ['a (hàng 1, cột 1)', -3, 3, 0.1, 1], b: ['b (hàng 1, cột 2)', -3, 3, 0.1, 1], c: ['c (hàng 2, cột 1)', -3, 3, 0.1, 0], d: ['d (hàng 2, cột 2)', -3, 3, 0.1, 1], t: ['Mức biến đổi', 0, 1, 0.01, 1] }, play: 't',
    draw(p, v, _s, c) {
      const a = 1 + (v.a - 1) * v.t, b = v.b * v.t, q = v.c * v.t, d = 1 + (v.d - 1) * v.t, M = (x: number, y: number): [number, number] => [a * x + b * y, q * x + d * y];
      p.axes('', '', false); for (let i = -8; i <= 8; i++) { p.line(...M(i, -8), ...M(i, 8), 'rgb(143 211 255 / .35)', 1); p.line(...M(-8, i), ...M(8, i), 'rgb(143 211 255 / .35)', 1); }
      p.path([M(0, 0), M(1, 0), M(1, 1), M(0, 1)], K.yellow, 1.5, YEL); if (c.circle) p.curve((t) => M(Math.cos(t), Math.sin(t))[0], (t) => M(Math.cos(t), Math.sin(t))[1], 0, 6.2832, K.chalk, 2.5);
      const T = v.a + v.d, D = v.a * v.d - v.b * v.c, disc = T * T - 4 * D; let e = 'Không có hướng riêng thực: mọi vectơ đều bị xoay.';
      if (disc >= -1e-9) { const r = Math.sqrt(Math.max(0, disc)), ls = [(T + r) / 2, (T - r) / 2]; if (c.eigen) for (const l of ls) { const u = Math.abs(v.b) > 1e-9 ? [v.b, l - v.a] : Math.abs(v.c) > 1e-9 ? [l - v.d, v.c] : Math.abs(l - v.a) < 1e-9 ? [1, 0] : [0, 1], k = 20 / Math.hypot(u[0], u[1]); p.line(-u[0] * k, -u[1] * k, u[0] * k, u[1] * k, K.green, 1.5, [7, 5]); } e = `Trị riêng: $${num(ls[0], 2)}$ và $${num(ls[1], 2)}$.`; }
      p.arrow(0, 0, a, q, K.yellow); p.arrow(0, 0, b, d, K.pink);
      return `$${texM([[v.a, v.b], [v.c, v.d]])}$ Diện tích nhân với $\\det = ${num(D, 2)}$. ${c.eigen ? e : 'Cột 1 (vàng) và cột 2 (hồng) là nơi hai vectơ đơn vị đáp xuống.'}`;
    },
  },
  'project': {
    title: 'Cái bóng của một vectơ', equal: true, view: [-5, 5, -3.2, 3.2], params: { x: ['b₁', -5, 5, 0.1, 2], y: ['b₂', -3, 3, 0.1, 2.5], s: ['Hướng đường thẳng (độ)', 0, 180, 1, 20] }, drag: drag('x', 'y'),
    draw(p, v) { const c = Math.cos((v.s * Math.PI) / 180), s = Math.sin((v.s * Math.PI) / 180), k = v.x * c + v.y * s; p.axes(); p.line(-9 * c, -9 * s, 9 * c, 9 * s, K.blue, 2); p.line(v.x, v.y, k * c, k * s, K.pink, 2, [6, 4]); p.arrow(0, 0, k * c, k * s, K.green); p.arrow(0, 0, v.x, v.y, K.yellow); p.dot(v.x, v.y, K.yellow, 7); return `Bóng (xanh lá): $(${num(k * c, 2)};\\ ${num(k * s, 2)})$. Phần dư (hồng) dài $${num(Math.hypot(v.x - k * c, v.y - k * s), 2)}$ và vuông góc với đường thẳng.`; },
  },
  'fit': {
    title: 'Kéo các điểm, đường thẳng chạy theo', view: [-0.5, 10.5, -1, 11], params: (c) => Object.fromEntries((c.points ?? [[1, 2], [3, 3], [5, 6], [7, 6], [9, 9]]).map((q: number[], i: number) => [`y${i}`, [`Điểm ${i + 1}, x = ${q[0]}`, 0, 10, 0.1, q[1]]])),
    drag(x, y, _v, _s, c) { const P: number[][] = c.points ?? [[1], [3], [5], [7], [9]]; let b = 0; P.forEach((q, i) => { if (Math.abs(q[0] - x) < Math.abs(P[b][0] - x)) b = i; }); return { [`y${b}`]: y }; },
    draw(p, v, _s, c) { const xs = (c.points ?? [[1], [3], [5], [7], [9]]).map((q: number[]) => q[0]) as number[], ys = xs.map((_, i) => v[`y${i}`]), [a, b] = L.ols(xs.map((x) => [1, x]), ys), f = (x: number) => a + b * x, sx = p.h / (p.v[3] - p.v[2]) / (p.w / (p.v[1] - p.v[0])); p.axes(); let sse = 0; xs.forEach((x, i) => { const e = ys[i] - f(x); sse += e * e; p.rect(x, f(x), x + Math.abs(e) * sx, ys[i], PIN); p.line(x, f(x), x, ys[i], K.pink, 2); }); p.fn(f, K.yellow, 3); xs.forEach((x, i) => p.dot(x, ys[i], K.chalk, 7)); return `$\\hat y = ${num(a, 2)} ${b < 0 ? '-' : '+'} ${num(Math.abs(b), 2)}x$. Tổng diện tích các ô vuông hồng: $${num(sse, 2)}$, nhỏ nhất có thể. $R^2 = ${num(1 - sse / Math.max(1e-9, L.sum(ys.map((y) => (y - L.mean(ys)) ** 2))), 3)}$.`; },
  },
  'markov': {
    title: 'Chuỗi Markov: lặp mãi rồi ổn định', view: (c) => [-0.5, (c.P ?? [1, 1]).length + 0.2, -0.12, 1.1], params: { n: ['Số bước n', 0, 30, 1, 0] }, play: 'n',
    draw(p, v, _s, c) { const P: number[][] = c.P ?? [[0.8, 0.3], [0.2, 0.7]], s0: number[] = c.s ?? P.map((_, i) => +!i), s = L.mv(L.mpow(P, v.n), s0), names = c.names ?? P.map((_, i) => `Trạng thái ${i + 1}`); s.forEach((x, i) => { p.rect(i, 0, i + 0.7, x, [YEL, BLU, PIN][i % 3], K.chalk); p.text(names[i], i + 0.35, 0, K.chalk, 'center', 14, 0, 18); p.text(num(x), i + 0.35, x, K.yellow, 'center', 16, 0, -8); }); return `Sau ${v.n} bước: $(${s.map((x) => num(x, 4)).join(';\\ ')})$.`; },
  },
  'dist': {
    title: 'Hình dáng của may rủi', params: (c) => ({ ...DIST[c.kind ?? 'normal'].p, a: ['Từ a', ...(DIST[c.kind ?? 'normal'].view(Object.fromEntries(Object.entries(DIST[c.kind ?? 'normal'].p).map(([k, q]) => [k, q[2]]))) as [number, number]), DIST[c.kind ?? 'normal'].int ? 1 : 0.01, c.from ?? 0], b: ['Đến b', ...(DIST[c.kind ?? 'normal'].view(Object.fromEntries(Object.entries(DIST[c.kind ?? 'normal'].p).map(([k, q]) => [k, q[2]]))) as [number, number]), DIST[c.kind ?? 'normal'].int ? 1 : 0.01, c.to ?? 1] }), view: (c, v) => distY(DIST[c.kind ?? 'normal'], v),
    draw(p, v, _s, c) { const d = DIST[c.kind ?? 'normal'], [lo, hi] = [Math.min(v.a, v.b), Math.max(v.a, v.b)]; p.axes(); let P = 0; if (d.int) for (let k = Math.max(0, Math.ceil(p.v[0])); k <= p.v[1]; k++) { const y = d.f(k, v), on = k >= lo && k <= hi; if (on) P += y; p.rect(k - 0.35, 0, k + 0.35, y, on ? K.yellow : BLU); } else { P = d.F(hi, v) - d.F(lo, v); p.area((x) => Math.min(d.f(x, v), 1e3), Z, lo, hi, YEL); p.fn((x) => d.f(x, v), K.chalk, 3); } const m = d.mean(v); p.line(m, 0, m, p.v[3], K.pink, 1.5, [5, 4]); return `$P(${num(lo, 2)} \\le X \\le ${num(hi, 2)}) = ${num(P, 4)}$. Trung bình (hồng) $${num(m)}$, độ lệch chuẩn $${num(d.sd(v))}$.`; },
  },
  'bayes': {
    title: 'Một nghìn người đi xét nghiệm', view: [0, 50, 0, 20.5], params: { p: ['Tỉ lệ mắc bệnh', 0.001, 0.5, 0.001, 0.01], a: ['Độ nhạy', 0.5, 1, 0.01, 0.95], b: ['Độ đặc hiệu', 0.5, 1, 0.01, 0.95] },
    draw(p, v) { const D = Math.round(1000 * v.p), tp = Math.round(D * v.a), fp = Math.round((1000 - D) * (1 - v.b)), r = Math.min(5, p.w / 125); for (let i = 0; i < 1000; i++) p.dot(Math.floor(i / 20) + 0.5, (i % 20) + 0.6, i < tp ? K.pink : i < D ? 'rgb(255 169 188 / .4)' : i < D + fp ? K.yellow : 'rgb(244 247 242 / .2)', r); return `Dương tính thật (hồng): ${tp}. Dương tính giả (vàng): ${fp}. Nếu dương tính, xác suất có bệnh là $${num((v.p * v.a) / (v.p * v.a + (1 - v.p) * (1 - v.b)))}$.`; },
  },
  'lln': {
    title: 'Tung đồng xu thật nhiều lần', seed: 'Tung lại từ đầu', view: (_c, v) => [-0.03 * v.n, v.n, -0.08, 1.05], params: { n: ['Số lần tung', 10, 3000, 10, 100], p: ['Xác suất ngửa', 0, 1, 0.01, 0.5] }, play: 'n',
    draw(p, v) { const r = L.rng(v.seed); let k = 0; const pts: [number, number][] = []; for (let i = 1; i <= v.n; i++) { k += +(r() < v.p); pts.push([i, k / i]); } p.axes('số lần'); p.line(0, v.p, v.n, v.p, K.pink, 2, [6, 4]); p.path(pts, K.yellow, 2); return `Sau ${v.n} lần: ${k} lần ngửa, tần suất $${num(k / v.n)}$. Xác suất thật: $${num(v.p, 2)}$.`; },
  },
  'clt': {
    title: 'Trung bình của mẫu biến thành hình chuông', seed: 'Lấy mẫu mới', view: (_c, v) => [v.lo ?? 0, 1, 0, 1], params: { n: ['Cỡ mẫu n', 1, 60, 1, 2] }, play: 'n', choices: { k: ['Tổng thể', 'dice', Object.fromEntries(Object.entries(sampler).map(([k, x]) => [k, x[0]]))] },
    draw(p, v, s) { const [, g, m, sd, [lo, hi]] = sampler[s.k], r = L.rng(v.seed), se = sd / Math.sqrt(v.n), xs = Array.from({ length: 3000 }, () => { let t = 0; for (let i = 0; i < v.n; i++) t += g(r); return t / v.n; }), top = Math.max(1.35 * L.phi(0) / se, 1.2 / (hi - lo)), d = s.k === 'dice' || s.k === 'coin' ? 1 / v.n : (hi - lo) / 45, k = Math.max(1, Math.round((hi - lo) / 45 / d)); p.v = [lo, hi, -0.09 * top, top]; p.axes(); const W = d * k, N = Math.ceil((hi - lo) / W), x0 = m - (N + 0.487) * W + (s.k === 'dice' && v.n % 2 ? d / 2 : 0); histogram(p, xs, x0, x0 + (2 * N + 1) * W, 2 * N + 1, BLU); p.fn((x) => L.phi((x - m) / se) / se, K.yellow, 2.5); return `3000 mẫu, mỗi mẫu ${v.n} số. Trung bình của các $\\bar x$: $${num(L.mean(xs))}$ (lý thuyết $${num(m)}$). Độ lệch chuẩn: $${num(L.sd(xs))}$ (lý thuyết $\\sigma/\\sqrt n = ${num(se)}$).`; },
  },
  'ci': {
    title: 'Quăng 60 tấm lưới bắt một con cá', seed: 'Quăng lại', view: [-2.2, 2.2, -2, 61], params: { n: ['Cỡ mẫu n', 2, 60, 1, 10], c: ['Độ tin cậy (%)', 50, 99, 1, 95] },
    draw(p, v) { const r = L.rng(v.seed), q = L.tinv(0.5 + v.c / 200, v.n - 1); let miss = 0; p.line(0, -2, 0, 61, K.yellow, 2); for (let i = 0; i < 60; i++) { const x = Array.from({ length: v.n }, () => gauss(r)), m = L.mean(x), e = (q * L.sd(x)) / Math.sqrt(v.n), bad = Math.abs(m) > e; miss += +bad; p.line(m - e, i, m + e, i, bad ? K.pink : K.dim, bad ? 3 : 2); p.dot(m, i, bad ? K.pink : K.chalk, 2.5); } return `Đường vàng là trung bình thật. ${60 - miss} trên 60 khoảng bắt trúng ($${num(((60 - miss) / 60) * 100, 0)}\\%$). ${miss} khoảng trượt có màu hồng.`; },
  },
  'power': {
    title: 'Hai kiểu sai lầm', view: [-4, 8, -0.04, 0.45], params: { d: ['Độ lệch thật (số σ)', 0, 2, 0.05, 0.8], n: ['Cỡ mẫu n', 1, 50, 1, 9], a: ['Mức ý nghĩa α', 0.005, 0.2, 0.005, 0.05] },
    draw(p, v) { const z = L.PhiInv(1 - v.a), s = v.d * Math.sqrt(v.n), f = (x: number) => L.phi(x - s); p.v[1] = Math.max(8, s + 4); p.axes('z'); p.area(L.phi, Z, z, p.v[1], PIN); p.area(f, Z, p.v[0], z, BLU); p.fn(L.phi, K.chalk, 3); p.fn(f, K.yellow, 3); p.line(z, 0, z, p.v[3], K.chalk, 1.5, [5, 4]); return `Trắng: khi $H_0$ đúng. Vàng: khi có độ lệch thật. $\\alpha = ${num(v.a)}$ (hồng), $\\beta = ${num(L.Phi(z - s))}$ (xanh), lực kiểm định $${num(1 - L.Phi(z - s))}$.`; },
  },
  'scatter': {
    title: 'Tương quan trông như thế nào', seed: 'Lấy mẫu mới', equal: true, view: [-3.6, 3.6, -3.2, 3.2], params: { r: ['Tương quan ρ', -0.99, 0.99, 0.01, 0.7], n: ['Số điểm', 10, 500, 10, 150] },
    draw(p, v) { const g = L.rng(v.seed), x: number[] = [], y: number[] = []; for (let i = 0; i < v.n; i++) { const a = gauss(g), b = gauss(g); x.push(a); y.push(v.r * a + Math.sqrt(1 - v.r ** 2) * b); } p.axes('x', 'y'); for (const k of [1, 2]) p.curve((t) => k * Math.cos(t), (t) => k * (v.r * Math.cos(t) + Math.sqrt(1 - v.r ** 2) * Math.sin(t)), 0, 6.2832, K.blue, 1.5); x.forEach((a, i) => p.dot(a, y[i], K.yellow, 3)); return `Tương quan thật $\\rho = ${num(v.r, 2)}$. Tương quan của mẫu: $r = ${num(L.corr(x, y))}$.`; },
  },
  'histogram': {
    title: 'Kéo một số liệu ra xa', view: (c) => { const d = dataOf(c), a = Math.min(...d), b = Math.max(...d), w = b - a; return [a - 0.2 * w, b + 0.7 * w, -0.28 * d.length / 2, d.length / 2 + 0.5]; }, params: (c) => { const d = dataOf(c), a = Math.min(...d), b = Math.max(...d); return { x: ['Số liệu cuối', a, b + 0.6 * (b - a), (b - a) / 100, d.at(-1)!], k: ['Số cột', 3, 20, 1, 7] }; }, drag: drag('x'),
    draw(p, v, _s, c) { const d = [...dataOf(c).slice(0, -1), v.x].sort((a, b) => a - b), lo = d[0], hi = d.at(-1)! + 1e-9, q = (f: number) => { const i = f * (d.length + 1) - 1, k = Math.max(0, Math.min(d.length - 2, Math.floor(i))); return d[k] + (i - k) * (d[k + 1] - d[k]); }, y = p.v[2] * 0.62, h = -p.v[2] * 0.14; p.axes('', '', false); histogram(p, d, lo, hi, v.k, BLU, false); p.line(lo, y, q(0.25), y); p.line(q(0.75), y, hi, y); p.path([[q(0.25), y - h], [q(0.75), y - h], [q(0.75), y + h], [q(0.25), y + h], [q(0.25), y - h]], K.chalk, 2); p.line(L.median(d), y - h, L.median(d), p.v[3], K.yellow, 2); p.line(L.mean(d), y - h, L.mean(d), p.v[3], K.pink, 2, [6, 4]); return `Trung bình (hồng): $${num(L.mean(d), 2)}$. Trung vị (vàng): $${num(L.median(d), 2)}$. Độ lệch chuẩn: $${num(L.sd(d), 2)}$.`; },
  },
  'qq': {
    title: 'Đồ thị xác suất chuẩn', seed: 'Lấy mẫu mới', view: [-2.8, 2.8, -3.2, 4.2], params: { n: ['Cỡ mẫu', 5, 200, 5, 40] }, choices: { k: ['Số liệu lấy từ', 'normal', { normal: 'Phân phối chuẩn', exp: 'Phân phối lệch phải', t: 'Phân phối đuôi dày', uniform: 'Phân phối đều' }] },
    draw(p, v, s) { const r = L.rng(v.seed), g: Record<string, () => number> = { normal: () => gauss(r), exp: () => -Math.log(1 - r()), t: () => gauss(r) / Math.sqrt((gauss(r) ** 2 + gauss(r) ** 2) / 2), uniform: () => r() }; let x = Array.from({ length: v.n }, g[s.k]); const m = L.mean(x), d = L.sd(x); x = x.map((t) => (t - m) / d).sort((a, b) => a - b); p.axes('điểm z lý thuyết', 'số liệu'); p.fn((t) => t, K.pink, 2); x.forEach((t, i) => p.dot(L.PhiInv((i + 0.5) / v.n), t, K.yellow, 4)); return 'Điểm nằm sát đường hồng: số liệu gần với phân phối chuẩn. Cong hoặc xòe ở đuôi: không chuẩn.'; },
  },
  'bootstrap': {
    title: 'Lấy mẫu lại từ chính mẫu', seed: 'Lấy lại', view: [0, 1, 0, 1], params: { B: ['Số lần lấy lại', 20, 3000, 20, 200] }, play: 'B', choices: { k: ['Thống kê', 'mean', { mean: 'Trung bình', median: 'Trung vị' }] },
    draw(p, v, s, c) { const d = dataOf(c), r = L.rng(v.seed), f = s.k === 'mean' ? L.mean : L.median, xs = Array.from({ length: v.B }, () => f(d.map(() => d[Math.floor(r() * d.length)]))).sort((a, b) => a - b), a = Math.min(...d), b = Math.max(...d), lo = xs[Math.floor(0.025 * v.B)], hi = xs[Math.ceil(0.975 * v.B) - 1], w = (b - a) / 40, n = Array(41).fill(0); xs.forEach((x) => n[Math.floor((x - a) / w)]++); const top = Math.max(...n) / v.B / w; p.v = [a - 0.05 * (b - a), b + 0.05 * (b - a), -0.12 * top, 1.15 * top]; p.axes(); histogram(p, xs, a, b + w, 41, BLU); for (const x of [lo, hi]) p.line(x, 0, x, p.v[3], K.pink, 2, [6, 4]); d.forEach((x) => p.dot(x, -0.02 * top, K.yellow, 4)); return `Từ mẫu gốc (chấm vàng): thống kê $${num(f(d), 2)}$. 95% giá trị lấy lại nằm trong $[${num(lo, 2)};\\ ${num(hi, 2)}]$.`; },
  },
  'anova': {
    title: 'Khác nhau thật hay do nhiễu', seed: 'Lấy mẫu mới', view: [0, 4, -1, 11], params: { a: ['Trung bình nhóm 1', 2, 8, 0.1, 4], b: ['Trung bình nhóm 2', 2, 8, 0.1, 5], c: ['Trung bình nhóm 3', 2, 8, 0.1, 6], s: ['Nhiễu trong nhóm σ', 0.2, 3, 0.1, 1], n: ['Số đo mỗi nhóm', 3, 30, 1, 8] },
    draw(p, v) { const r = L.rng(v.seed), G = [v.a, v.b, v.c].map((m) => Array.from({ length: v.n }, () => m + v.s * gauss(r))), M = L.mean(G.flat()); p.axes('', '', false); p.line(0, M, 4, M, K.dim, 1.5, [6, 4]); G.forEach((g, i) => { g.forEach((y, j) => p.dot(i + 0.8 + (0.4 * j) / v.n, y, [K.yellow, K.blue, K.green][i], 4)); p.line(i + 0.7, L.mean(g), i + 1.3, L.mean(g), K.pink, 3); }); const B = L.sum(G.map((g) => v.n * (L.mean(g) - M) ** 2)) / 2, W = L.sum(G.map((g) => L.variance(g))) / 3, F = B / W; return `Khác biệt giữa nhóm: $MS = ${num(B, 2)}$. Nhiễu trong nhóm: $MS = ${num(W, 2)}$. $F = ${num(F, 2)}$, giá trị $P ${1 - L.Fcdf(F, 2, 3 * v.n - 3) < 1e-4 ? '< 0.0001' : '= ' + num(1 - L.Fcdf(F, 2, 3 * v.n - 3), 4)}$.`; },
  },
  'interaction': {
    title: 'Hai yếu tố và tương tác', view: [-1.6, 1.8, 0, 100], params: { a: ['Hiệu ứng A', -30, 30, 1, 16], b: ['Hiệu ứng B', -30, 30, 1, 10], i: ['Tương tác AB', -30, 30, 1, 0] },
    draw(p, v) { const y = (a: number, b: number) => 50 + (v.a * a + v.b * b + v.i * a * b) / 2; p.axes('A', '', false); for (const [b, col, n] of [[-1, K.blue, 'B thấp'], [1, K.yellow, 'B cao']] as [number, string, string][]) { p.line(-1, y(-1, b), 1, y(1, b), col, 3); p.dot(-1, y(-1, b), col); p.dot(1, y(1, b), col); p.text(n, 1, y(1, b), col, 'left', 14, 10, 4); } return `Đổi A từ thấp lên cao: khi B thấp, kết quả đổi $${num(v.a - v.i)}$; khi B cao, đổi $${num(v.a + v.i)}$. ${v.i ? 'Hai đường không song song: có tương tác.' : 'Hai đường song song: không có tương tác.'}`; },
  },
  'control': {
    title: 'Dây chuyền có đang trục trặc không', seed: 'Chạy ca khác', view: [-2, 41, -6, 6], params: { d: ['Lệch từ mẫu 21 (số σ)', 0, 3, 0.1, 1], l: ['Hệ số λ của EWMA', 0.05, 1, 0.05, 0.2] }, choices: { k: ['Biểu đồ', 'x', { x: 'Shewhart (3σ)', ewma: 'EWMA', cusum: 'CUSUM' }] },
    draw(p, v, s) { const r = L.rng(v.seed), z = Array.from({ length: 40 }, (_, i) => gauss(r) + (i >= 20 ? v.d : 0)); let e = 0, a = 0, b = 0; const y = z.map((x) => { if (s.k === 'x') return [x]; if (s.k === 'ewma') return [(e = v.l * x + (1 - v.l) * e)]; a = Math.max(0, a + x - 0.5); b = Math.max(0, b - x - 0.5); return [a, -b]; }), lim = (i: number) => (s.k === 'x' ? 3 : s.k === 'cusum' ? 5 : 2.7 * Math.sqrt((v.l / (2 - v.l)) * (1 - (1 - v.l) ** (2 * i)))); if (s.k === 'cusum') p.v = [-2, 41, -9, 16]; p.axes('mẫu', '', false); for (const k of [1, -1]) p.fn((x) => (x >= 1 ? k * lim(x) : NaN), K.pink, 2); p.line(20.5, p.v[2], 20.5, p.v[3], K.dim, 1, [4, 4]); let hit = 0; y[0].forEach((_, j) => p.path(y.map((q, i) => [i + 1, q[j]]), K.dim, 1.5)); y.forEach((q, i) => q.forEach((t) => { const out = Math.abs(t) > lim(i + 1); if (out && i >= 20 && !hit) hit = i + 1; p.dot(i + 1, t, out ? K.pink : K.yellow, out ? 6 : 3.5); })); return hit ? `Báo động ở mẫu ${hit}, tức ${hit - 20} mẫu sau khi quy trình lệch.` : 'Chưa có báo động nào sau mẫu 20.'; },
  },
};

export const Gallery = () => <>{Object.keys(SIMS).filter((k) => k !== 'hero').map((k) => <SimBox key={k} id={k} />)}</>;

const init = (sim: Sim, c: any) => {
  const ps = typeof sim.params === 'function' ? sim.params(c) : { ...(sim.params ?? {}) };
  for (const k in ps) { ps[k] = [...ps[k]]; if (c.range?.[k]) [ps[k][1], ps[k][2]] = c.range[k]; if (typeof c[k] === 'number') ps[k][4] = c[k]; }
  const v: Vals = { seed: c.seed ?? 7 }, s: Strs = {};
  for (const k in ps) v[k] = ps[k][4];
  for (const k in sim.fields) s[k] = c[k] ?? sim.fields[k][1];
  for (const k in sim.choices) s[k] = c[k] ?? sim.choices[k][1];
  return { ps, v, s };
};

export default function SimBox({ id, config: c = {} }: { id: string; config?: any }) {
  const sim = SIMS[id]; if (!sim) throw new Error(`Không có mô phỏng ${id}.`);
  const start = useMemo(() => init(sim, c), [id, JSON.stringify(c)]), ps = start.ps;
  const [v, setV] = useState(start.v), [s, setS] = useState(start.s), [w, setW] = useState(0), [note, setNote] = useState(''), [bad, setBad] = useState(''), [playing, setPlaying] = useState(false), [font, setFont] = useState(false), [ready, setReady] = useState(!sim.three);
  const box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), plot = useRef<Plot>(null), stage = useRef<Stage>(null), three = useRef<typeof import('./three')>(null);
  const hero = id === 'hero', h = Math.round(Math.min(hero ? innerHeight * 0.52 : 430, Math.max(240, w * (hero ? 0.6 : 0.62))));
  const clamp = (k: string, x: number) => { const [, lo, hi, st] = ps[k]; return Number(Math.min(hi, Math.max(lo, lo + Math.round((x - lo) / st) * st)).toFixed(6)); };

  useLayoutEffect(() => { setW(box.current!.clientWidth); const o = new ResizeObserver(([e]) => setW(e.contentRect.width)); o.observe(box.current!); return () => o.disconnect(); }, []);
  useEffect(() => {
    if (!sim.three) { document.fonts?.load('14px Andika').then(() => setFont(true)); return; }
    let live = true;
    import('./three').then((m) => { if (!live) return; three.current = m; stage.current = new m.Stage(canvas.current!, c.dist); setReady(true); }).catch((e) => live && setBad('Máy này không mở được hình 3D: ' + e.message));
    return () => { live = false; stage.current?.dispose(); };
  }, []);
  useEffect(() => { if (sim.three && ready && w) stage.current!.size(w, h); }, [w, h, ready]);
  useEffect(() => {
    if (!w || !ready) return;
    try {
      let t: string;
      if (sim.three) t = stage.current!.draw(three.current!.draw3[id], v, s, c);
      else {
        const el = canvas.current!, d = Math.min(3, devicePixelRatio || 1); el.width = w * d; el.height = h * d;
        const x = el.getContext('2d')!; x.scale(d, d);
        const view = c.view ?? (typeof sim.view === 'function' ? sim.view(c, v) : sim.view) ?? [-5, 5, -3.2, 3.2];
        plot.current = new Plot(x, w, h, view, sim.equal); t = sim.draw!(plot.current, v, s, c);
      }
      setNote(t); setBad('');
    } catch (e: any) { setBad(e.message); }
  }, [v, s, w, h, ready, font]);
  useEffect(() => {
    if (!playing || !sim.play) return;
    const back = sim.play[0] === '-', k = sim.play.replace('-', ''), [, lo, hi, st] = ps[k], whole = st >= 1 && hi - lo <= 60, t0 = performance.now(), ms = whole ? Math.min(9000, 450 * (hi - lo)) : 5000;
    const from = back ? hi : lo, to = back ? lo : hi; let f = 0;
    const tick = (now: number) => { const u = Math.min(1, (now - t0) / ms); setV((o) => ({ ...o, [k]: clamp(k, from + (to - from) * u) })); if (u < 1) f = requestAnimationFrame(tick); else setPlaying(false); };
    f = requestAnimationFrame(tick); return () => cancelAnimationFrame(f);
  }, [playing]);

  const move = (e: React.PointerEvent) => {
    if (!sim.drag || !plot.current || !(e.buttons & 1)) return;
    const r = canvas.current!.getBoundingClientRect(), [x, y] = plot.current.inv(e.clientX - r.left, e.clientY - r.top), n = sim.drag(x, y, v, s, c);
    setPlaying(false); setV((o) => ({ ...o, ...Object.fromEntries(Object.entries(n).filter(([k]) => ps[k]).map(([k, q]) => [k, clamp(k, q)])) }));
  };
  const hide: string[] = c.hide ?? [];
  return <div className="board" ref={box}>
    <div className="top">{hero ? <h1>{sim.title}</h1> : <h3>{c.title ?? sim.title}</h3>}</div>
    <canvas ref={canvas} className={sim.drag || sim.three ? 'grab' : ''} style={{ height: h }} role="img" aria-label={note.replace(/\$/g, '')} onPointerDown={(e) => { if (sim.drag) { e.currentTarget.setPointerCapture(e.pointerId); move(e); } }} onPointerMove={move} />
    <div className="readout"><Text inline>{note}</Text></div>
    <div className="controls">
      {Object.entries(sim.fields ?? {}).filter(([k]) => !hide.includes(k)).map(([k, [l]]) => <label key={k}><span>{l}</span><input type="text" value={s[k]} spellCheck={false} autoComplete="off" onChange={(e) => setS({ ...s, [k]: e.target.value })} /></label>)}
      {Object.entries(sim.choices ?? {}).filter(([k]) => !hide.includes(k)).map(([k, [l, , o]]) => <label key={k}><span>{l}</span><select value={s[k]} onChange={(e) => setS({ ...s, [k]: e.target.value })}>{Object.entries(o).map(([a, b]) => <option key={a} value={a}>{b}</option>)}</select></label>)}
      {Object.entries(ps).filter(([k]) => !hide.includes(k)).map(([k, [l, lo, hi, st]]) => <label key={k}><span>{l}</span><output>{num(v[k])}</output><input type="range" min={lo} max={hi} step={st} value={v[k]} onChange={(e) => { setPlaying(false); setV({ ...v, [k]: +e.target.value }); }} /></label>)}
      {bad && <p className="bad" role="alert">{bad}</p>}
      {!hero && <div className="buttons">
        {sim.play && !hide.includes(sim.play.replace('-', '')) && <button type="button" onClick={() => setPlaying(!playing)}>{playing ? 'Dừng' : 'Chạy'}</button>}
        {sim.seed && <button type="button" onClick={() => setV({ ...v, seed: v.seed + 1 })}>{sim.seed}</button>}
        <button type="button" onClick={() => { setPlaying(false); setV(start.v); setS(start.s); }}>Về ban đầu</button></div>}
    </div>
  </div>;
}

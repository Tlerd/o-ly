// Functions available to expressions in lesson files. Also used to re-derive answers independently.
type F = (x: number) => number;
type M = number[][];

export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- calculus
/** Derivative by Richardson-extrapolated central differences. */
export const D = (f: F, x: number, h = 1e-3 * Math.max(1, Math.abs(x))) => {
  const d = (k: number) => (f(x + k) - f(x - k)) / (2 * k);
  return (4 * d(h / 2) - d(h)) / 3;
};
export const D2 = (f: F, x: number, h = 1e-3 * Math.max(1, Math.abs(x))) =>
  (-f(x + 2 * h) + 16 * f(x + h) - 30 * f(x) + 16 * f(x - h) - f(x - 2 * h)) / (12 * h * h);
/** Integral by tanh-sinh quadrature. Accepts infinite limits and endpoint singularities. */
export function I(f: F, a: number, b: number): number {
  if (a === b) return 0;
  if (a > b) return -I(f, b, a);
  if (a === -Infinity && b === Infinity) return I(f, -Infinity, 0) + I(f, 0, Infinity);
  if (b === Infinity) return I((t) => f(a + t), 0, 1) + I((u) => f(a + 1 / u) / (u * u), 0, 1);
  if (a === -Infinity) return I((t) => f(-t), -b, Infinity);
  const c = (a + b) / 2, r = (b - a) / 2, h = 1 / 64;
  let s = 0;
  for (let k = -256; k <= 256; k++) {
    const t = k * h, u = (Math.PI / 2) * Math.sinh(t);
    const w = ((Math.PI / 2) * Math.cosh(t)) / Math.cosh(u) ** 2;
    // Distance to the nearer endpoint, kept accurate for singular integrands.
    const q = r * (2 / (1 + Math.exp(2 * Math.abs(u))));
    const x = Math.abs(u) < 1e-12 ? c : u < 0 ? a + q : b - q;
    if (w === 0 || x <= a || x >= b) continue;
    const y = f(x) * w;
    if (Number.isFinite(y)) s += y;
  }
  return s * h * r;
}
export const lim = (f: F, a: number, side = 0) => {
  if (Math.abs(a) === Infinity) return f(Math.sign(a) * 1e6);
  const h = 1e-4 * Math.max(1, Math.abs(a));
  if (side) return 2 * f(a + (side * h) / 2) - f(a + side * h);
  return (f(a + h) + f(a - h)) / 2;
};
export const S = (f: F, from: number, to: number) => {
  let s = 0;
  for (let i = from; i <= to; i++) s += f(i);
  return s;
};
export const root = (f: F, a: number, b: number) => {
  let fa = f(a);
  for (let i = 0; i < 200; i++) {
    const m = (a + b) / 2, fm = f(m);
    if (fa * fm <= 0) b = m;
    else { a = m; fa = fm; }
  }
  return (a + b) / 2;
};
/** x that minimizes f on [a, b]: grid scan, then golden section. */
export const argmin = (f: F, a: number, b: number) => {
  let best = a;
  for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000; if (f(x) < f(best)) best = x; }
  let lo = Math.max(a, best - (b - a) / 2000), hi = Math.min(b, best + (b - a) / 2000);
  const g = (Math.sqrt(5) - 1) / 2;
  for (let i = 0; i < 80; i++) { const p = hi - g * (hi - lo), q = lo + g * (hi - lo); if (f(p) < f(q)) hi = q; else lo = p; }
  return (lo + hi) / 2;
};
export const argmax = (f: F, a: number, b: number) => argmin((x) => -f(x), a, b);
export const min = (f: F, a: number, b: number) => f(argmin(f, a, b));
export const max = (f: F, a: number, b: number) => f(argmax(f, a, b));
/** y(t1) for y' = f(t, y), y(t0) = y0 (number or vector), by RK4. */
export function ode(f: (t: number, y: any) => any, t0: number, y0: any, t1: number, n = 2000): any {
  const vec = Array.isArray(y0);
  const g = (t: number, y: number[]): number[] => (vec ? f(t, y) : [f(t, y[0])]);
  let y: number[] = vec ? [...y0] : [y0], t = t0;
  const h = (t1 - t0) / n, add = (u: number[], v: number[], k: number) => u.map((x, i) => x + k * v[i]);
  for (let i = 0; i < n; i++, t += h) {
    const a = g(t, y), b = g(t + h / 2, add(y, a, h / 2)), c = g(t + h / 2, add(y, b, h / 2)), d = g(t + h, add(y, c, h));
    y = y.map((x, j) => x + (h / 6) * (a[j] + 2 * b[j] + 2 * c[j] + d[j]));
  }
  return vec ? y : y[0];
}
export const euler = (f: (t: number, y: number) => number, t0: number, y0: number, h: number, n: number) => {
  let y = y0;
  for (let i = 0; i < n; i++) y += h * f(t0 + i * h, y);
  return y;
};

// ---- linear algebra
export const T = (a: M): M => a[0].map((_, j) => a.map((r) => r[j]));
export const mul = (a: M, b: M): M => a.map((r) => b[0].map((_, j) => r.reduce((s, x, k) => s + x * b[k][j], 0)));
export const mv = (a: M, v: number[]) => a.map((r) => dot(r, v));
export const dot = (u: number[], v: number[]) => u.reduce((s, x, i) => s + x * v[i], 0);
export const norm = (u: number[]) => Math.sqrt(dot(u, u));
export const cross = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const eye = (n: number): M => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => +(i === j)));
export const mpow = (a: M, n: number): M => { let r = eye(a.length); for (let i = 0; i < n; i++) r = mul(r, a); return r; };
export function rref(m: M): M {
  const a = m.map((r) => [...r]);
  let r = 0;
  for (let c = 0; c < a[0].length && r < a.length; c++) {
    let p = r;
    for (let i = r; i < a.length; i++) if (Math.abs(a[i][c]) > Math.abs(a[p][c])) p = i;
    if (Math.abs(a[p][c]) < 1e-9) continue;
    [a[p], a[r]] = [a[r], a[p]];
    const k = a[r][c];
    a[r] = a[r].map((x) => x / k);
    for (let i = 0; i < a.length; i++) if (i !== r) { const q = a[i][c]; a[i] = a[i].map((x, j) => x - q * a[r][j]); }
    r++;
  }
  return a;
}
export const rank = (a: M) => rref(a).filter((r) => r.some((x) => Math.abs(x) > 1e-9)).length;
export const solve = (a: M, b: number[]) => rref(a.map((r, i) => [...r, b[i]])).map((r) => r[r.length - 1]);
export const inv = (a: M) => rref(a.map((r, i) => [...r, ...eye(a.length)[i]])).map((r) => r.slice(a.length));
export const det = (a: M): number =>
  a.length === 1 ? a[0][0] : a[0].reduce((s, x, j) => s + (j % 2 ? -1 : 1) * x * det(a.slice(1).map((r) => r.filter((_, k) => k !== j))), 0);
export const tr = (a: M) => a.reduce((s, r, i) => s + r[i], 0);
/** Real eigenvalues, descending, as roots of the characteristic polynomial (scan plus bisection, simple roots) or Jacobi when symmetric. */
export function eig(a: M): number[] {
  const n = a.length;
  if (a.every((r, i) => r.every((x, j) => Math.abs(x - a[j][i]) < 1e-12))) {
    let m = a.map((r) => [...r]);
    for (let k = 0; k < 200; k++) {
      let p = 0, q = 1, big = 0;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.abs(m[i][j]) > big) { big = Math.abs(m[i][j]); p = i; q = j; }
      if (big < 1e-13) break;
      const t = 0.5 * Math.atan2(2 * m[p][q], m[q][q] - m[p][p]), g = eye(n);
      g[p][p] = g[q][q] = Math.cos(t); g[p][q] = Math.sin(t); g[q][p] = -Math.sin(t);
      m = mul(T(g), mul(m, g));
    }
    return m.map((r, i) => r[i]).sort((x, y) => y - x);
  }
  const c = (x: number) => det(a.map((r, i) => r.map((v, j) => v - (i === j ? x : 0))));
  const R = 1.0137 + Math.max(...a.map((r) => r.reduce((s, x) => s + Math.abs(x), 0))), out: number[] = [];
  for (let i = 0, N = 4001; i < N; i++) {
    const x = -R + (2 * R * i) / N, y = -R + (2 * R * (i + 1)) / N;
    if (c(x) * c(y) < 0) out.push(root(c, x, y));
  }
  return out.reverse();
}

// ---- combinatorics and special functions
export const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
export const C = (n: number, k: number) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };
export const P = (n: number, k: number) => { let r = 1; for (let i = 0; i < k; i++) r *= n - i; return r; };
export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const LG = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
export const lgamma = (x: number): number => {
  if (x < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * x))) - lgamma(1 - x);
  x--;
  const t = x + 7.5;
  return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(LG.reduce((s, c, i) => (i ? s + c / (x + i) : c), 0));
};
export const gamma = (x: number) => Math.exp(lgamma(x));

// ---- distributions
export const phi = (z: number) => Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI);
/** Regularized lower incomplete gamma. */
export function gammaP(a: number, x: number): number {
  if (x <= 0) return 0;
  if (x < a + 1) {
    let s = 1 / a, t = s;
    for (let n = 1; n < 1000; n++) { t *= x / (a + n); s += t; if (t < s * 1e-15) break; }
    return s * Math.exp(-x + a * Math.log(x) - lgamma(a));
  }
  let b = x + 1 - a, c = 1e300, d = 1 / b, h = d;
  for (let i = 1; i < 1000; i++) {
    const an = -i * (i - a);
    b += 2; d = 1 / (an * d + b); c = b + an / c;
    const e = d * c; h *= e;
    if (Math.abs(e - 1) < 1e-15) break;
  }
  return 1 - Math.exp(-x + a * Math.log(x) - lgamma(a)) * h;
}
/** Regularized incomplete beta. */
export function betaI(x: number, a: number, b: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  if (x > (a + 1) / (a + b + 2)) return 1 - betaI(1 - x, b, a);
  const front = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x)) / a;
  let c = 1, d = 1 - ((a + b) * x) / (a + 1);
  d = 1 / d;
  let h = d;
  for (let m = 1; m < 500; m++) {
    let n = (m * (b - m) * x) / ((a + 2 * m - 1) * (a + 2 * m));
    d = 1 / (1 + n * d); c = 1 + n / c; h *= d * c;
    n = (-(a + m) * (a + b + m) * x) / ((a + 2 * m) * (a + 2 * m + 1));
    d = 1 / (1 + n * d); c = 1 + n / c;
    const e = d * c; h *= e;
    if (Math.abs(e - 1) < 1e-15) break;
  }
  return front * h;
}
export const Phi = (z: number) => (z >= 0 ? 0.5 + 0.5 * gammaP(0.5, (z * z) / 2) : 0.5 - 0.5 * gammaP(0.5, (z * z) / 2));
export const tcdf = (t: number, v: number) => { const p = 0.5 * betaI(v / (v + t * t), v / 2, 0.5); return t > 0 ? 1 - p : p; };
export const chi2cdf = (x: number, v: number) => gammaP(v / 2, x / 2);
export const Fcdf = (x: number, a: number, b: number) => (x <= 0 ? 0 : betaI((a * x) / (a * x + b), a / 2, b / 2));
const quantile = (F: F, p: number, lo: number, hi: number) => root((x) => F(x) - p, lo, hi);
export const PhiInv = (p: number) => quantile(Phi, p, -12, 12);
export const tinv = (p: number, v: number) => quantile((x) => tcdf(x, v), p, -400, 400);
export const chi2inv = (p: number, v: number) => quantile((x) => chi2cdf(x, v), p, 0, 20 * v + 200);
export const Finv = (p: number, a: number, b: number) => quantile((x) => Fcdf(x, a, b), p, 0, 10000);
export const binom = (k: number, n: number, p: number) => C(n, k) * p ** k * (1 - p) ** (n - k);
export const pois = (k: number, m: number) => Math.exp(-m + k * Math.log(m) - lgamma(k + 1));
export const hyper = (k: number, N: number, K: number, n: number) => (C(K, k) * C(N - K, n - k)) / C(N, n);

// ---- data
export const sum = (a: number[]) => a.reduce((s, x) => s + x, 0);
export const mean = (a: number[]) => sum(a) / a.length;
export const variance = (a: number[]) => { const m = mean(a); return sum(a.map((x) => (x - m) ** 2)) / (a.length - 1); };
export const sd = (a: number[]) => Math.sqrt(variance(a));
export const cov = (a: number[], b: number[]) => { const p = mean(a), q = mean(b); return sum(a.map((x, i) => (x - p) * (b[i] - q))) / (a.length - 1); };
export const corr = (a: number[], b: number[]) => cov(a, b) / sd(a) / sd(b);
export const median = (a: number[]) => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
/** Least squares coefficients for rows X (add your own column of ones). */
export const ols = (X: M, y: number[]) => solve(mul(T(X), X), mv(T(X), y));
export const range = (a: number, b: number, s = 1) => { const r: number[] = []; for (let x = a; x <= b + 1e-9; x += s) r.push(x); return r; };

export const pi = Math.PI, E = Math.E, inf = Infinity;
export const ln = Math.log, sec = (x: number) => 1 / Math.cos(x), csc = (x: number) => 1 / Math.sin(x), cot = (x: number) => 1 / Math.tan(x);
export const { sin, cos, tan, asin, acos, atan, atan2, sinh, cosh, tanh, asinh, acosh, atanh, exp, sqrt, cbrt, abs, floor, ceil, round, sign, log10, log2, hypot } = Math;
export const near = (a: number, b: number, tol = 1e-6) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));

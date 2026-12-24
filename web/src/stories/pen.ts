// Chalk for the short films. Every scene draws on a fixed 560 x 400 sheet, which the player scales to the screen.
export const W = 560, H = 400;
export const C = { chalk: '#F4F7F2', yellow: '#FFD95A', blue: '#8FD3FF', pink: '#FFA9BC', green: '#A5EBB0', dim: 'rgb(244 247 242 / .5)', faint: 'rgb(244 247 242 / .16)', board: '#17483B', dark: '#0F352B' };
export type P2 = [number, number]; export type P3 = [number, number, number]; export type Mat = number[][];

const wrap = (color: string) => (x: string | number) => `{\\color{${color}}{${x}}}`;
/** The same colors inside a formula, so that a number and its picture always match. */
export const tex = { y: wrap(C.yellow), b: wrap(C.blue), p: wrap(C.pink), g: wrap(C.green) };
export const fix = (x: number, d = 2) => { const s = String(Number(x.toFixed(d))); return s === '-0' ? '0' : s; };
export const texMat = (m: (string | number)[][], kind = 'bmatrix') => `\\begin{${kind}}${m.map((r) => r.join('&')).join('\\\\')}\\end{${kind}}`;
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = (u: number) => { const x = clamp(u); return x * x * (3 - 2 * x); };
/** Part i of n inside one step. */
export const part = (u: number, i: number, n: number) => ease(u * n - i);
export const mul = (a: Mat, b: Mat): Mat => a.map((r) => b[0].map((_, j) => r.reduce((s, x, k) => s + x * b[k][j], 0)));
export const apply = (a: Mat, v: number[]) => a.map((r) => r.reduce((s, x, k) => s + x * v[k], 0));
export const alpha = (hex: string, a: number) => `rgb(${parseInt(hex.slice(1, 3), 16)} ${parseInt(hex.slice(3, 5), 16)} ${parseInt(hex.slice(5, 7), 16)} / ${a})`;
/** Camera above the ground looking at the origin; z points up. The third number is the depth toward the viewer. */
export const view3 = (yaw: number, pitch: number, cx: number, cy: number, s: number) => ([x, y, z]: number[]): P3 => {
  const a = x * Math.cos(yaw) - y * Math.sin(yaw), d = x * Math.sin(yaw) + y * Math.cos(yaw);
  return [cx + s * a, cy - s * (z * Math.cos(pitch) - d * Math.sin(pitch) * -1), z * Math.sin(pitch) - d * Math.cos(pitch)];
};

export class Pen {
  c: CanvasRenderingContext2D;
  constructor(c: CanvasRenderingContext2D) { this.c = c; }
  clear() { this.c.fillStyle = C.board; this.c.fillRect(0, 0, W, H); this.c.lineJoin = this.c.lineCap = 'round'; }
  /** Draws with opacity a. */
  fade(a: number, f: () => void) { if (a <= 0.01) return; const { c } = this, old = c.globalAlpha; c.globalAlpha = old * Math.min(1, a); f(); c.globalAlpha = old; }
  path(pts: readonly (readonly number[])[], color: string, w = 2.5, fill = '') {
    const { c } = this; c.beginPath(); pts.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
    if (fill) { c.closePath(); c.fillStyle = fill; c.fill(); } if (w) { c.strokeStyle = color; c.lineWidth = w; c.stroke(); }
  }
  line(a: readonly number[], b: readonly number[], color: string = C.chalk, w = 2.5, dash: number[] = []) { this.c.setLineDash(dash); this.path([a, b], color, w); this.c.setLineDash([]); }
  arrow(a: readonly number[], b: readonly number[], color: string = C.chalk, w = 3) {
    const n = Math.hypot(b[0] - a[0], b[1] - a[1]); if (n < 4) return; const q = Math.atan2(b[1] - a[1], b[0] - a[0]), h = Math.min(12, n / 2), at = (s: number, d: number): P2 => [b[0] - s * Math.cos(q + d), b[1] - s * Math.sin(q + d)];
    this.path([a, at(h * 0.7, 0)], color, w); this.path([b, at(h, 0.45), at(h, -0.45)], color, 0, color);
  }
  dot(a: readonly number[], r: number, color: string) { const { c } = this; c.beginPath(); c.arc(a[0], a[1], Math.max(0, r), 0, 7); c.fillStyle = color; c.fill(); }
  ring(a: readonly number[], r: number, color: string, w = 2, fill = '') { const { c } = this; c.beginPath(); c.arc(a[0], a[1], Math.max(0, r), 0, 7); if (fill) { c.fillStyle = fill; c.fill(); } if (w) { c.strokeStyle = color; c.lineWidth = w; c.stroke(); } }
  box(x: number, y: number, w: number, h: number, stroke: string, fill = '', lw = 2, r = 6) { const { c } = this; c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } }
  text(s: string | number, x: number, y: number, color: string = C.chalk, size = 18, align: CanvasTextAlign = 'center', bold = false) { const { c } = this; c.font = `${bold ? 700 : 400} ${size}px Andika, sans-serif`; c.fillStyle = color; c.textAlign = align; c.fillText(String(s), x, y); }
  /** Matrix with its top left cell corner at (x, y). color(i, j) returns '' to leave a cell empty. */
  mat(m: (string | number)[][], x: number, y: number, cw: number, ch: number, color: (i: number, j: number) => string = () => C.chalk, bars = false, size = 20) {
    const w = m[0].length * cw, h = m.length * ch;
    m.forEach((r, i) => r.forEach((s, j) => { const k = color(i, j); if (k) this.text(s, x + (j + 0.5) * cw, y + (i + 0.5) * ch + size * 0.36, k, size); }));
    for (const [a, d] of [[x - 3, 6], [x + w + 3, -6]]) this.path(bars ? [[a, y], [a, y + h]] : [[a + d, y], [a, y], [a, y + h], [a + d, y + h]], C.dim, 2);
  }
  /** Axes inside a box. Returns the map from numbers to the sheet. */
  axes(x: number, y: number, w: number, h: number, v: [number, number, number, number], xl = '', yl = '', every: P2 = [1, 1]) {
    const X = (a: number) => x + ((a - v[0]) / (v[1] - v[0])) * w, Y = (b: number) => y + h - ((b - v[2]) / (v[3] - v[2])) * h;
    for (let a = Math.ceil(v[0] / every[0]) * every[0]; a <= v[1]; a += every[0]) { this.line([X(a), y], [X(a), y + h], C.faint, 1); if (a) this.text(fix(a), X(a), Y(Math.max(0, v[2])) + 16, C.dim, 13); }
    for (let b = Math.ceil(v[2] / every[1]) * every[1]; b <= v[3]; b += every[1]) { this.line([x, Y(b)], [x + w, Y(b)], C.faint, 1); if (b) this.text(fix(b), X(Math.max(0, v[0])) - 6, Y(b) + 5, C.dim, 13, 'right'); }
    this.line([x, Y(0)], [x + w, Y(0)], C.dim, 1.5); this.line([X(0), y], [X(0), y + h], C.dim, 1.5);
    if (xl) this.text(xl, x + w, Y(0) + 32, C.chalk, 14, 'right'); if (yl) this.text(yl, X(0) + 6, y + 6, C.chalk, 14, 'left');
    return (a: number, b: number): P2 => [X(a), Y(b)];
  }
  clip(x: number, y: number, w: number, h: number, f: () => void) { const { c } = this; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); f(); c.restore(); }
}

// Small drawing helper for the 2D blackboard: math coordinates in, chalk out.
export const K = { chalk: '#F4F7F2', yellow: '#FFD95A', blue: '#8FD3FF', pink: '#FFA9BC', green: '#A5EBB0', dim: 'rgb(244 247 242 / .55)', grid: 'rgb(244 247 242 / .11)' };
export type Fn = (x: number) => number;
export type View = [number, number, number, number];

const nice = (span: number, n: number) => { const r = span / n, p = 10 ** Math.floor(Math.log10(r)), m = r / p; return p * (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10); };
export const num = (x: number, d = 3): string => (!Number.isFinite(x) ? (Number.isNaN(x) ? '?' : x > 0 ? '\\infty' : '-\\infty') : String(Number(Math.abs(x) >= 1000 ? x.toFixed(1) : x.toFixed(d))).replace(/^-0$/, '0'));
export const frac = (x: number) => { for (let q = 1; q <= 60; q++) if (Math.abs(x * q - Math.round(x * q)) < 1e-7) { const p = Math.round(x * q); return q === 1 ? String(p || 0) : `${p}/${q}`; } return num(x, 2); };

export class Plot {
  c: CanvasRenderingContext2D; w: number; h: number; v: View;
  constructor(c: CanvasRenderingContext2D, w: number, h: number, v: View, equal?: boolean) {
    this.c = c; this.w = w; this.h = h; this.v = [...v];
    if (equal) {
      const sx = w / (v[1] - v[0]), sy = h / (v[3] - v[2]), s = Math.min(sx, sy), mx = (v[0] + v[1]) / 2, my = (v[2] + v[3]) / 2;
      this.v = [mx - w / s / 2, mx + w / s / 2, my - h / s / 2, my + h / s / 2];
    }
  }
  X = (x: number) => ((x - this.v[0]) / (this.v[1] - this.v[0])) * this.w;
  Y = (y: number) => this.h - ((y - this.v[2]) / (this.v[3] - this.v[2])) * this.h;
  inv = (px: number, py: number): [number, number] => [this.v[0] + (px / this.w) * (this.v[1] - this.v[0]), this.v[2] + ((this.h - py) / this.h) * (this.v[3] - this.v[2])];
  axes(xl = '', yl = '', lines = true) {
    const { c, v } = this, dx = nice(v[1] - v[0], this.w / 75), dy = nice(v[3] - v[2], this.h / 55);
    const ax = Math.min(this.h - 18, Math.max(2, this.Y(0))), ay = Math.min(this.w - 30, Math.max(2, this.X(0)));
    c.lineWidth = 1; c.font = '12px Andika, sans-serif';
    for (let x = Math.ceil(v[0] / dx) * dx; x <= v[1]; x += dx) {
      if (lines) { c.strokeStyle = K.grid; c.beginPath(); c.moveTo(this.X(x), 0); c.lineTo(this.X(x), this.h); c.stroke(); }
      if (Math.abs(x) > dx / 9) { c.fillStyle = K.dim; c.textAlign = 'center'; c.fillText(num(x, 4), this.X(x), ax + 14); }
    }
    for (let y = Math.ceil(v[2] / dy) * dy; y <= v[3]; y += dy) {
      if (lines) { c.strokeStyle = K.grid; c.beginPath(); c.moveTo(0, this.Y(y)); c.lineTo(this.w, this.Y(y)); c.stroke(); }
      if (Math.abs(y) > dy / 9) { c.fillStyle = K.dim; c.textAlign = 'left'; c.fillText(num(y, 4), ay + 5, this.Y(y) + 4); }
    }
    c.strokeStyle = K.dim; c.beginPath(); c.moveTo(0, this.Y(0)); c.lineTo(this.w, this.Y(0)); c.moveTo(this.X(0), 0); c.lineTo(this.X(0), this.h); c.stroke();
    if (xl) { c.fillStyle = K.chalk; c.textAlign = 'right'; c.fillText(xl, this.w - 6, ax - 7); }
    if (yl) { c.fillStyle = K.chalk; c.textAlign = 'left'; c.fillText(yl, ay + 7, 14); }
  }
  fn(f: Fn, color = K.chalk, width = 2.5, a = this.v[0], b = this.v[1]) {
    const { c } = this, n = Math.ceil(Math.abs(this.X(b) - this.X(a)) / 1.5) || 1;
    c.strokeStyle = color; c.lineWidth = width; c.lineJoin = 'round'; c.beginPath();
    let pen = false, last = 0;
    for (let i = 0; i <= n; i++) {
      const x = a + ((b - a) * i) / n, y = f(x), py = Math.max(-9999, Math.min(9999, this.Y(y)));
      // Lift the pen at poles and jumps.
      if (!Number.isFinite(y) || (pen && Math.abs(py - last) > this.h * 0.9)) { pen = false; if (!Number.isFinite(y)) continue; }
      if (pen) c.lineTo(this.X(x), py); else c.moveTo(this.X(x), py);
      pen = true; last = py;
    }
    c.stroke();
  }
  curve(x: Fn, y: Fn, a: number, b: number, color = K.chalk, width = 2.5, n = 500) {
    this.path(Array.from({ length: n + 1 }, (_, i) => { const t = a + ((b - a) * i) / n; return [x(t), y(t)] as [number, number]; }), color, width);
  }
  path(pts: [number, number][], color = K.chalk, width = 2.5, fill?: string) {
    const { c } = this; c.beginPath(); let pen = false;
    for (const [x, y] of pts) { if (!Number.isFinite(x + y)) { pen = false; continue; } if (pen) c.lineTo(this.X(x), this.Y(y)); else c.moveTo(this.X(x), this.Y(y)); pen = true; }
    if (fill) { c.closePath(); c.fillStyle = fill; c.fill(); }
    if (width) { c.strokeStyle = color; c.lineWidth = width; c.lineJoin = 'round'; c.stroke(); }
  }
  area(f: Fn, g: Fn, a: number, b: number, fill: string) {
    if (b === a) return;
    const n = 200, xs = Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
    this.path([...xs.map((x) => [x, f(x)] as [number, number]), ...xs.reverse().map((x) => [x, g(x)] as [number, number])].filter((q) => Number.isFinite(q[1])), '', 0, fill);
  }
  line(x1: number, y1: number, x2: number, y2: number, color = K.chalk, width = 2, dash: number[] = []) {
    const { c } = this; c.setLineDash(dash); c.strokeStyle = color; c.lineWidth = width; c.beginPath(); c.moveTo(this.X(x1), this.Y(y1)); c.lineTo(this.X(x2), this.Y(y2)); c.stroke(); c.setLineDash([]);
  }
  arrow(x1: number, y1: number, x2: number, y2: number, color = K.chalk, width = 3) {
    this.line(x1, y1, x2, y2, color, width);
    const { c } = this, a = Math.atan2(this.Y(y2) - this.Y(y1), this.X(x2) - this.X(x1)), px = this.X(x2), py = this.Y(y2);
    if (Math.hypot(px - this.X(x1), py - this.Y(y1)) < 4) return;
    c.fillStyle = color; c.beginPath(); c.moveTo(px, py); for (const d of [-0.4, 0.4]) c.lineTo(px - 13 * Math.cos(a + d), py - 13 * Math.sin(a + d)); c.fill();
  }
  rect(x1: number, y1: number, x2: number, y2: number, fill: string, stroke = '') {
    const { c } = this, a = [this.X(x1), this.Y(y1), this.X(x2) - this.X(x1), this.Y(y2) - this.Y(y1)] as const;
    c.fillStyle = fill; c.fillRect(...a); if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1; c.strokeRect(...a); }
  }
  dot(x: number, y: number, color = K.yellow, r = 6, hollow = false) {
    const { c } = this; c.beginPath(); c.arc(this.X(x), this.Y(y), r, 0, 7); c.fillStyle = hollow ? '#17483B' : color; c.fill(); if (hollow) { c.strokeStyle = color; c.lineWidth = 2; c.stroke(); }
  }
  text(s: string, x: number, y: number, color = K.chalk, align: CanvasTextAlign = 'left', size = 14, dx = 0, dy = 0) {
    const { c } = this; c.font = `${size}px Andika, sans-serif`; c.fillStyle = color; c.textAlign = align; c.fillText(s, this.X(x) + dx, this.Y(y) + dy);
  }
}

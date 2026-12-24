// 3D blackboard. Loaded only by lessons that need it. The z axis points up.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { fnOf, compile } from '../expr';
import * as L from '../../../server/mathlib.ts';
import { K, num } from './plot';

type Draw3 = (g: THREE.Group, v: Record<string, number>, s: Record<string, string>, c: any) => string;
const V = (a: number[]) => new THREE.Vector3(a[0], a[1], a[2]);
const mat = (color: string, opacity = 1) => new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide, transparent: opacity < 1, opacity, depthWrite: opacity === 1 });
const line = (g: THREE.Group, pts: number[][], color: string) => g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts.map(V)), new THREE.LineBasicMaterial({ color })));
const dot = (g: THREE.Group, p: number[], color: string, r = 0.09) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat(color)); m.position.copy(V(p)); g.add(m); };
function label(g: THREE.Group, s: string, p: number[], color: string = K.chalk) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 64;
  const x = c.getContext('2d')!; x.font = '40px Andika, sans-serif'; x.fillStyle = color; x.textAlign = 'center'; x.fillText(s, 128, 46);
  const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false })); m.scale.set(2, 0.5, 1); m.position.copy(V(p)); g.add(m);
}
function arrow(g: THREE.Group, a: number[], b: number[], color: string, name = '') {
  const d = V(b).sub(V(a)), n = d.length(); if (n < 1e-6) return;
  g.add(new THREE.ArrowHelper(d.clone().normalize(), V(a), n, color, Math.min(0.35, n / 3), Math.min(0.2, n / 5)));
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, n, 8), mat(color)); rod.position.copy(V(a).add(V(b)).multiplyScalar(0.5)); rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); g.add(rod);
  if (name) label(g, name, b.map((x, i) => x + (x - a[i]) * 0.1 + (i === 2 ? 0.2 : 0)), color);
}
function tube(g: THREE.Group, pts: number[][], color: string, r: number, top = false) {
  const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V)), Math.max(8, pts.length), r, 6), mat(color));
  if (top) { m.material.depthTest = false; m.material.transparent = true; m.renderOrder = 2; } g.add(m);
}
function axes(g: THREE.Group, r: number) {
  for (const [i, n] of ['x', 'y', 'z'].entries()) { const e = [0, 0, 0]; e[i] = r; line(g, [e.map((x) => -x), e], '#9DB8AE'); label(g, n, e.map((x) => x * 1.08), '#C9D8D1'); }
}
/** Mesh from a parametric surface (u, w) in [0,1]^2. */
function sheet(g: THREE.Group, f: (u: number, w: number) => number[], n: number, m: number, color: string, opacity = 1) {
  const pos: number[] = [], idx: number[] = [];
  for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) pos.push(...f(i / n, j / m).map((x) => (Number.isFinite(x) ? x : 0)));
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); o.setIndex(idx); o.computeVertexNormals();
  g.add(new THREE.Mesh(o, mat(color, opacity)));
}

export const draw3: Record<string, Draw3> = {
  solid(g, v, s, c) {
    const f = fnOf(s.f), a = c.a ?? 0, b = c.b ?? 2, n = v.n, dx = (b - a) / n, shell = c.axis === 'y', k = v.turn / 360;
    axes(g, Math.max(3, b + 0.5));
    let vol = 0;
    for (let i = 0; i < n; i++) {
      const x0 = a + i * dx, x1 = x0 + dx, m = (x0 + x1) / 2, r = f(m), col = i % 2 ? K.yellow : K.blue, W = 2 * Math.PI * k;
      if (shell) {
        vol += 2 * Math.PI * m * r * dx;
        for (const R of [x0, x1]) sheet(g, (u, w) => [R * Math.cos(W * u), R * Math.sin(W * u), r * w], 40, 1, col, 0.55);
        sheet(g, (u, w) => [(x0 + dx * w) * Math.cos(W * u), (x0 + dx * w) * Math.sin(W * u), r], 40, 1, col, 0.8);
      } else {
        vol += Math.PI * r * r * dx;
        sheet(g, (u, w) => [x0 + dx * w, r * Math.sin(W * u), r * Math.cos(W * u)], 40, 1, col, 0.85);
        for (const x of [x0, x1]) sheet(g, (u, w) => [x, r * w * Math.sin(W * u), r * w * Math.cos(W * u)], 40, 1, col, 0.85);
      }
    }
    line(g, L.range(0, 60).map((i) => { const x = a + ((b - a) * i) / 60; return [x, 0, f(x)]; }), K.pink);
    const exact = shell ? 2 * Math.PI * L.I((x) => x * f(x), a, b) : Math.PI * L.I((x) => f(x) ** 2, a, b);
    return `Tổng thể tích ${n} ${shell ? 'vỏ' : 'lát'}: $${num(vol)}$. Giá trị đúng: $${num(exact)}$.`;
  },
  planes(g, v, _s, c) {
    const A: number[][] = c.A ?? [[1, 1, 1], [1, -1, 0], [0, 1, -1]], b: number[] = [...(c.b ?? [3, 0, 0])]; b[2] += v.d;
    axes(g, 4);
    A.forEach((r, i) => {
      const n = V(r), k = b[i] / n.lengthSq(), m = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), mat([K.yellow, K.blue, K.pink][i], 0.45));
      m.position.copy(n.clone().multiplyScalar(k)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n.clone().normalize()); g.add(m);
    });
    const rk = L.rank(A), ra = L.rank(A.map((r, i) => [...r, b[i]]));
    if (rk === 3) { const x = L.solve(A, b); dot(g, x, '#fff', 0.16); return `Ba mặt cắt nhau tại đúng một điểm: $(${x.map((t) => num(t, 2)).join(';\\ ')})$.`; }
    return ra > rk ? 'Không có điểm chung cho cả ba mặt: hệ vô nghiệm.' : 'Ba mặt chung nhau cả một đường: hệ có vô số nghiệm.';
  },
  space(g, v, _s, c) {
    const u = [v.a, v.b, v.c], w: number[] = c.w ?? [0, 2, 1], x = L.cross(u, w), mode = c.mode ?? 'cross';
    axes(g, 4); arrow(g, [0, 0, 0], u, K.yellow, 'u'); arrow(g, [0, 0, 0], w, K.blue, 'v');
    if (mode === 'proj') {
      const k = L.dot(u, w) / L.dot(w, w), p = w.map((t) => t * k); arrow(g, [0, 0, 0], p, K.pink, 'hình chiếu'); line(g, [u, p], K.chalk);
      return `$\\operatorname{proj}_v u = ${num(k)}\\,v$, khoảng cách từ ngọn $u$ đến đường thẳng: $${num(L.norm(u.map((t, i) => t - p[i])))}$.`;
    }
    sheet(g, (p, q) => u.map((t, i) => t * p + w[i] * q), 1, 1, K.green, 0.45);
    if (mode === 'span') { const t: number[] = c.t ?? [1, 1, 3]; arrow(g, [0, 0, 0], t, K.pink, 'w'); const d = L.det([u, w, t]); return `$\\det[u\\ v\\ w] = ${num(d)}$. ${Math.abs(d) < 0.05 ? 'Ba vectơ nằm trên một mặt phẳng: phụ thuộc tuyến tính.' : 'Ba vectơ độc lập: chúng sinh ra cả không gian.'}`; }
    arrow(g, [0, 0, 0], x, K.pink, 'u × v');
    return `$u\\times v = (${x.map((t) => num(t, 2)).join(';\\ ')})$. Diện tích hình bình hành: $${num(L.norm(x))}$.`;
  },
  surface(g, v, s, c) {
    const f = compile(s.f), r = c.r ?? 2, k = c.scale ?? 1, z = (x: number, y: number) => f({ ...v, x, y }), N = 48;
    axes(g, r * 1.4);
    sheet(g, (p, q) => { const x = r * (2 * p - 1), y = r * (2 * q - 1); return [x, y, k * z(x, y)]; }, N, N, K.blue, 0.8);
    for (let i = 0; i <= 8; i++) { const t = r * (i / 4 - 1), xs = L.range(0, 40).map((j) => r * (j / 20 - 1)); line(g, xs.map((x) => [x, t, k * z(x, t) + 0.01]), '#1E5A7A'); line(g, xs.map((y) => [t, y, k * z(t, y) + 0.01]), '#1E5A7A'); }
    const { x, y } = v; if (x === undefined || y === undefined) return '';
    dot(g, [x, y, k * z(x, y)], K.yellow, r * 0.06); line(g, [[x, y, 0], [x, y, k * z(x, y)]], K.yellow);
    if (c.bend) {
      // Half the Hessian is the matrix A of the quadratic part. Its eigenvectors are the principal directions.
      const e = 1e-3 * r, a = (z(x + e, y) - 2 * z(x, y) + z(x - e, y)) / (2 * e * e), d = (z(x, y + e) - 2 * z(x, y) + z(x, y - e)) / (2 * e * e), b = (z(x + e, y + e) - z(x + e, y - e) - z(x - e, y + e) + z(x - e, y - e)) / (8 * e * e);
      const w = Math.hypot((a - d) / 2, b), l = [(a + d) / 2 + w, (a + d) / 2 - w].map((q) => (Math.abs(q) < 1e-4 ? 0 : q)), t = Math.atan2(2 * b, a - d) / 2;
      l.forEach((q, i) => {
        const p = t + (i * Math.PI) / 2, pts = L.range(-20, 20).map((j) => { const u = x + (j / 20) * r * 0.55 * Math.cos(p), o = y + (j / 20) * r * 0.55 * Math.sin(p); return [u, o, k * z(u, o) + 0.02 * r]; });
        tube(g, pts, q > 0 ? K.green : q < 0 ? K.pink : K.chalk, r * 0.022, true);
      });
      const kind = l[1] > 0 ? 'Cong lên theo cả hai hướng: **bát**.' : l[0] < 0 ? 'Cong xuống theo cả hai hướng: **đồi**.' : l[0] > 0 && l[1] < 0 ? 'Một hướng lên, một hướng xuống: **yên ngựa**.' : 'Có một hướng thẳng: **máng**.';
      return `$\\lambda_1=${num(l[0], 2)},\\ \\lambda_2=${num(l[1], 2)}$. ${kind} Xanh là cong lên, hồng là cong xuống.`;
    }
    return `$f(${num(x, 2)};\\ ${num(y, 2)}) = ${num(z(x, y))}$`;
  },
  /** Spinning circles drawn along time. One circle gives cos and sin, more circles give the square wave. */
  helix(g, v, _s, c) {
    const n = v.n ?? 1, W = c.turns ?? 2, end = 2 * Math.PI * W, X = (t: number) => (7 * t) / end - 3.5, F = 2.1;
    const at = (t: number, m = n) => { let a = 0, b = 0; for (let k = 1; k <= m; k++) { const q = 2 * k - 1; a += Math.cos(q * t) / q; b += Math.sin(q * t) / q; } return [a, b]; };
    line(g, [[-3.5, 0, 0], [3.9, 0, 0]], '#9DB8AE'); label(g, 't', [4.1, 0, 0], '#C9D8D1');
    sheet(g, (u, w) => [7 * u - 3.5, F * (2 * w - 1), -F], 1, 1, '#12352B', 0.55); sheet(g, (u, w) => [7 * u - 3.5, F, F * (2 * w - 1)], 1, 1, '#12352B', 0.55);
    line(g, [[-3.5, 0, -F + 0.01], [3.5, 0, -F + 0.01]], '#9DB8AE'); line(g, [[-3.5, F - 0.01, 0], [3.5, F - 0.01, 0]], '#9DB8AE');
    const N = Math.max(2, Math.ceil((v.t / end) * 160 * W)), P = L.range(0, N).map((i) => { const t = (v.t * i) / N, [a, b] = at(t); return [X(t), a, b]; });
    if (v.t > 0.01) { tube(g, P, K.yellow, 0.045); tube(g, P.map(([x, , b]) => [x, F - 0.03, b]), K.pink, 0.035); if (n === 1) tube(g, P.map(([x, a]) => [x, a, -F + 0.03]), K.blue, 0.035); }
    const x = X(v.t), [a, b] = at(v.t);
    for (let k = 1; k <= n; k++) { const [p, q] = at(v.t, k - 1), r = 1 / (2 * k - 1), e = at(v.t, k); line(g, L.range(0, 48).map((i) => [x, p + r * Math.cos((i * Math.PI) / 24), q + r * Math.sin((i * Math.PI) / 24)]), K.chalk); line(g, [[x, p, q], [x, e[0], e[1]]], K.chalk); }
    dot(g, [x, a, b], K.yellow, 0.11); line(g, [[x, a, b], [x, F, b]], K.pink); dot(g, [x, F, b], K.pink, 0.08);
    if (n === 1 && !c.n) { line(g, [[x, a, b], [x, a, -F]], K.blue); dot(g, [x, a, -F], K.blue, 0.08); label(g, 'cos t', [3.6, -0.6, -F + 0.3], K.blue); label(g, 'sin t', [3.3, F, F - 0.3], K.pink); return `$t=${num(v.t / Math.PI, 2)}\\pi$: $e^{it}=${num(a, 2)}${b < 0 ? '-' : '+'}${num(Math.abs(b), 2)}\\,i$. Xanh: $\\cos t$. Hồng: $\\sin t$.`; }
    return `$${L.range(1, Math.min(n, 4)).map((k) => (k === 1 ? '\\sin t' : `\\frac1{${2 * k - 1}}\\sin ${2 * k - 1}t`)).join('+')}${n > 4 ? '+\\dots' : ''}=${num(b, 2)}$. Nhiều vòng tròn hơn thì bóng trên tường **vuông** hơn.`;
  },
  /** A 3x3 matrix acting on a cube. Each column is where one axis arrow lands. */
  cube(g, v) {
    const q = (v.q * Math.PI) / 180, C = Math.cos(q), S = Math.sin(q), A = L.mul([[C, -S, 0], [S, C, 0], [0, 0, 1]], [[v.x, v.k, 0], [0, v.y, 0], [0, 0, v.z]]), f = (p: number[]) => L.mv(A, p);
    axes(g, 3.6);
    const box = (h: (p: number[]) => number[], color: string) => { for (const a of [0, 1, 2]) for (const s of [-1, 1]) for (const t of [-1, 1]) { const p = [0, 0, 0], o = [0, 0, 0]; p[a] = -1; o[a] = 1; p[(a + 1) % 3] = o[(a + 1) % 3] = s; p[(a + 2) % 3] = o[(a + 2) % 3] = t; line(g, [h(p), h(o)], color); } };
    box((p) => p, '#5F8577'); box(f, K.chalk);
    for (const a of [0, 1, 2]) for (const s of [-1, 1]) sheet(g, (u, w) => { const p = [0, 0, 0]; p[a] = s; p[(a + 1) % 3] = 2 * u - 1; p[(a + 2) % 3] = 2 * w - 1; return f(p); }, 1, 1, K.blue, 0.14);
    const cols = [K.yellow, K.green, K.pink]; [0, 1, 2].forEach((i) => { const e = [0, 0, 0]; e[i] = 1.6; arrow(g, [0, 0, 0], f(e), cols[i], ['Ae₁', 'Ae₂', 'Ae₃'][i]); });
    const D = L.det(A), rows = A.map((r) => r.map((n, j) => `\\textcolor{${cols[j]}}{${num(n, 2)}}`).join('&')).join('\\\\');
    return `$A=\\begin{bmatrix}${rows}\\end{bmatrix}$, $\\det A=${num(D, 2)}$. ${Math.abs(D) < 5e-3 ? 'Khối bị ép bẹp: không có đường quay lại.' : `Thể tích đổi ${num(Math.abs(D), 2)} lần${D < 0 ? ', và khối bị lật gương' : ''}.`}`;
  },
};

export class Stage {
  r: THREE.WebGLRenderer; cam = new THREE.PerspectiveCamera(38, 1, 0.1, 200); scene = new THREE.Scene(); g = new THREE.Group(); ctl: OrbitControls;
  constructor(canvas: HTMLCanvasElement, dist = 11) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); this.r.setPixelRatio(Math.min(2, devicePixelRatio));
    this.cam.up.set(0, 0, 1); this.cam.position.set(dist * 0.62, -dist * 0.68, dist * 0.42);
    const sun = new THREE.DirectionalLight('#fff', 2.2); sun.position.set(4, -6, 9); this.scene.add(new THREE.AmbientLight('#fff', 1.6), sun, this.g);
    this.ctl = new OrbitControls(this.cam, canvas); this.ctl.enableZoom = false; this.ctl.enablePan = false; this.ctl.addEventListener('change', () => this.render());
  }
  size(w: number, h: number) { this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.render(); }
  render() { this.r.render(this.scene, this.cam); }
  clear() { this.g.traverse((o: any) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); }); this.g.clear(); }
  draw(f: Draw3, v: Record<string, number>, s: Record<string, string>, c: any) { this.clear(); const t = f(this.g, v, s, c); this.render(); return t; }
  dispose() { this.clear(); this.ctl.dispose(); this.r.dispose(); }
}

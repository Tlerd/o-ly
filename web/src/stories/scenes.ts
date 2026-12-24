// The short films. A scene is a pure function of time: k(j) runs from 0 to 1 during step j, and stays at 1 afterwards.
import { rng } from '../../../server/mathlib.ts';
import { LAND } from './land.ts';
import { alpha, apply, C, clamp, ease, fix, mix, mul, part, Pen, tex, texMat, view3, W, type Mat, type P2 } from './pen.ts';

export type Vals = Record<string, number>;
export interface Step { d: number; say: string | ((v: Vals) => string); tex?: (v: Vals, k: (j: number) => number) => string }
export interface Story {
  title: string; real: string; lesson: string; seed?: boolean;
  params?: Record<string, [string, number, number, number, number]>; choices?: Record<string, [string, string[]]>;
  steps: Step[]; draw: (p: Pen, v: Vals, k: (j: number) => number, t: number) => void;
}
const { y: Y, b: B, p: PK, g: G } = tex, { PI, sin, cos, sqrt, hypot, round, abs, max, min, floor } = Math;
const ints = (seed: number, n: number, a: number, b: number) => { const r = rng(seed); return Array.from({ length: n }, () => a + floor(r() * (b - a + 1))); };
const seq = <T>(n: number, f: (i: number) => T) => Array.from({ length: n + 1 }, (_, i) => f(i));
const sgn = (x: number) => (x < 0 ? `(${fix(x)})` : fix(x));

// --- hoa-don: elimination
const bill = (v: Vals, k: (j: number) => number) => {
  const r1 = [1, 2, v.x + 2 * v.y], r2 = [3, 1, 3 * v.x + v.y], a = r2.map((q, i) => q - 3 * k(2) * r1[i]), s = mix(1, -1 / 5, k(3)), b = a.map((q) => q * s), c = r1.map((q, i) => q - 2 * k(4) * [0, 1, v.y][i]);
  return { rows: [c, b], line2: a };
};
// --- sarrus
const sar = (v: Vals): Mat => { const q = ints(v.seed, 9, 0, 5); return [q.slice(0, 3), q.slice(3, 6), q.slice(6)]; };
const diag = (m: Mat, i: number, up: boolean) => [0, 1, 2].map((j) => m[up ? 2 - j : j][(i + j) % 3]);
const sum = (a: number[]) => a.reduce((s, x) => s + x, 0), prod = (a: number[]) => a.reduce((s, x) => s * x, 1);
const sarSum = (m: Mat, up: boolean) => sum([0, 1, 2].map((i) => prod(diag(m, i, up))));
// --- co-dinh-thuc: built backwards so that every corner is 1
const chio = (v: Vals): Mat[] => {
  const q = ints(v.seed + 40, 14, -2, 3), grow = (m: Mat, t: number[], l: number[]): Mat => [[1, ...t], ...m.map((r, i) => [l[i], ...r.map((x, j) => x + l[i] * t[j])])];
  const m2 = [[q[0] + 3, q[1]], [q[2], q[3] + 2]], m3 = grow(m2, q.slice(4, 6), q.slice(6, 8)); return [grow(m3, q.slice(8, 11), q.slice(11, 14)), m3, m2];
};
// --- quet-giay
const warp = (v: Vals): Mat => [[v.a, v.b], [v.c, v.d]];
const det2 = (m: Mat) => m[0][0] * m[1][1] - m[0][1] * m[1][0];
const lerpM = (a: Mat, b: Mat, u: number): Mat => a.map((r, i) => r.map((x, j) => mix(x, b[i][j], u)));
const I2: Mat = [[1, 0], [0, 1]], flat = (v: Vals): Mat => [[v.a, v.b], [v.a * 0.5, v.b * 0.5]];
const scan = (v: Vals, k: (j: number) => number) => lerpM(lerpM(lerpM(I2, warp(v), k(1)), I2, k(2)), flat(v), k(3));
// --- rubik
const Rz = (q: number): Mat => [[cos(q), -sin(q), 0], [sin(q), cos(q), 0], [0, 0, 1]], Rx = (q: number): Mat => [[1, 0, 0], [0, cos(q), -sin(q)], [0, sin(q), cos(q)]], Ry = (q: number): Mat => [[cos(q), 0, sin(q)], [0, 1, 0], [-sin(q), 0, cos(q)]];
const FACES: [number[], number[], number[], string][] = [[[1, 0, 0], [0, 1, 0], [0, 0, 1], '#E8505B'], [[-1, 0, 0], [0, 1, 0], [0, 0, 1], '#F59B42'], [[0, 1, 0], [1, 0, 0], [0, 0, 1], '#3E8EF0'], [[0, -1, 0], [1, 0, 0], [0, 0, 1], '#3CB878'], [[0, 0, 1], [1, 0, 0], [0, 1, 0], '#F4F7F2'], [[0, 0, -1], [1, 0, 0], [0, 1, 0], '#FFD95A']];
function cube(p: Pen, m: Mat, cx: number, cy: number, s: number) {
  const eye = view3(-2.45, 0.45, cx, cy, s), at = (n: number[], a: number[], b: number[], u: number, w: number) => eye(apply(m, n.map((q, i) => q + a[i] * u + b[i] * w)));
  for (const [n, a, b, color] of FACES) {
    if (eye(apply(m, n))[2] <= eye([0, 0, 0])[2] + 1e-6) continue;
    p.path([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, w]) => at(n, a, b, u, w)), '#0B1F19', 2, '#0B1F19');
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const u = (i * 2) / 3 - 1, w = (j * 2) / 3 - 1, e = 0.05, z = 2 / 3 - 0.05; p.path([[u + e, w + e], [u + z, w + e], [u + z, w + z], [u + e, w + z]].map(([q, r]) => at(n, a, b, q, r)), '', 0, color); }
  }
}
const rot = (v: Vals, k: (j: number) => number) => { const q = (v.q * PI) / 180; return { z: q * k(0), x: q * k(1), y: q * k(2) }; };
const axisTex = (v: Vals, u: number, make: (q: number) => Mat, name: string) => `R_${name}=${texMat(make((v.q * PI * u) / 180).map((r) => r.map((x) => (abs(x) === 1 || x === 0 ? fix(x) : Y(x.toFixed(2))))))}`;
// --- anh-so
const art = (s: string) => s.split('/').map((r) => [...r].map((q) => +q * 25 + 10));
const SMILE = art('0099999900/0999999990/9999999999/9909999099/9909999099/9999999999/9099999909/9900000099/0999999990/0099999900'), HEART = art('0000000000/0660000660/6996006996/6999669996/6999999996/0699999960/0069999600/0006996000/0000660000/0000000000');
// --- duong-bay
const CITY: [string, number, number][] = [['Los Angeles', -118.4, 33.9], ['Vancouver', -123.2, 49.2], ['Paris', 2.5, 49], ['Helsinki', 25, 60.3]], HN: [string, number, number] = ['Hà Nội', 105.8, 21.2];
const rad = PI / 180, unit = (lon: number, lat: number) => [cos(lat * rad) * cos(lon * rad), cos(lat * rad) * sin(lon * rad), sin(lat * rad)], wrapLon = (x: number) => ((((x + 180) % 360) + 360) % 360) - 180, merc = (lat: number) => Math.log(Math.tan(PI / 4 + (lat * rad) / 2));
const inner = (a: number[], b: number[]) => sum(a.map((x, i) => x * b[i]));
const flight = (v: Vals) => {
  const c = CITY[v.city], a = unit(HN[1], HN[2]), b = unit(c[1], c[2]), w = Math.acos(clamp(inner(a, b), -1, 1)), dl = wrapLon(c[1] - HN[1]), dm = merc(c[2]) - merc(HN[2]), dp = (c[2] - HN[2]) * rad, q = abs(dm) > 1e-9 ? dp / dm : cos(HN[2] * rad);
  const great = (u: number) => { const p = a.map((x, i) => (sin((1 - u) * w) * x + sin(u * w) * b[i]) / sin(w)); return [Math.atan2(p[1], p[0]) / rad, Math.asin(p[2]) / rad]; };
  return { c, w, great, rhumb: (u: number) => [HN[1] + dl * u, (2 * Math.atan(Math.exp(merc(HN[2]) + dm * u)) - PI / 2) / rad], short: 6371 * w, long: 6371 * hypot(dp, q * dl * rad), dot: inner(a, b) };
};
const km = (x: number) => String(round(x)).replace(/\B(?=(\d{3})+$)/g, '\\,'), kmT = (x: number) => km(x).replace(/\\,/g, ' ');
// --- xet-nghiem
const crowd = (v: Vals) => { const sick = round(v.p * 10), hit = round((sick * v.s) / 100), wrong = round(((1000 - sick) * v.f) / 100); return { sick, hit, wrong, all: hit + wrong }; };
// --- o-vuong
const rides = (v: Vals) => { const r = rng(v.seed + 3); return [1.5, 3, 4, 5.5, 7, 8.5].map((x): P2 => [x, 12 + 6 * x + (r() - 0.5) * 26]); };
const best = (d: P2[]) => { const mx = sum(d.map((q) => q[0])) / d.length, my = sum(d.map((q) => q[1])) / d.length, b = sum(d.map((q) => (q[0] - mx) * (q[1] - my))) / sum(d.map((q) => (q[0] - mx) ** 2)); return [my - b * mx, b]; };
const guess = (v: Vals, k: (j: number) => number) => { const [a, b] = best(rides(v)), u = k(3) + 0.35 * sin(k(4) * 2 * PI); return [mix(52, a, u), mix(-1, b, u)]; };
const sse = (d: P2[], [a, b]: number[]) => sum(d.map(([x, y]) => (y - a - b * x) ** 2));
// --- bia-ban
const shots = (seed: number, bx: number, by: number, s: number) => { const r = rng(seed); return Array.from({ length: 12 }, () => { const m = s * sqrt(-2 * Math.log(1 - r() * 0.95)), q = 2 * PI * r(); return [bx + m * cos(q), by + m * sin(q)]; }); };
const spread = (d: number[][]) => { const m = [0, 1].map((i) => sum(d.map((q) => q[i])) / d.length); return { m, bias: m[0] ** 2 + m[1] ** 2, vari: sum(d.map((q) => (q[0] - m[0]) ** 2 + (q[1] - m[1]) ** 2)) / d.length }; };
const archers = (v: Vals) => [shots(v.seed + 5, 1.7, 1.2, 0.28), shots(v.seed + 9, 0, 0, 1.35)];

export const STORIES: Record<string, Story> = {
  'hoa-don': {
    title: 'Trừ hóa đơn để tìm giá', real: 'Hai hóa đơn quán trà sữa, không ghi giá từng món', lesson: 'dai-so/khu-gauss',
    params: { x: ['Giá trà (chục nghìn)', 1, 5, 1, 2], y: ['Giá bánh (chục nghìn)', 1, 5, 1, 3] },
    steps: [
      { d: 4, say: (v) => `Bạn A: 1 trà, 2 bánh, hết ${v.x + 2 * v.y} chục nghìn. Bạn B: 3 trà, 1 bánh, hết ${3 * v.x + v.y}. Mỗi hóa đơn là một đường thẳng.`, tex: (v) => `\\begin{cases}${Y(`x+2y=${v.x + 2 * v.y}`)}\\\\${B(`3x+y=${3 * v.x + v.y}`)}\\end{cases}` },
      { d: 3, say: 'Chỉ giữ lại các con số. Chỗ hai đường cắt nhau là giá cần tìm.' },
      { d: 5, say: 'Lấy hóa đơn B trừ 3 lần hóa đơn A: trà biến mất. Đường xanh **quay**, giao điểm **đứng yên**.', tex: () => `${B('R_2')}\\leftarrow ${B('R_2')}-3${Y('R_1')}` },
      { d: 4, say: (v) => `Chia dòng dưới cho −5: vẫn là đường cũ, chỉ viết gọn hơn. Bánh giá ${v.y} chục nghìn.`, tex: (v) => `${B('R_2')}\\leftarrow ${B('R_2')}\\div(-5)\\quad\\Rightarrow\\quad ${B(`y=${v.y}`)}` },
      { d: 5, say: 'Bớt 2 cái bánh khỏi hóa đơn A. Đường vàng quay tới khi đứng thẳng.', tex: () => `${Y('R_1')}\\leftarrow ${Y('R_1')}-2${B('R_2')}` },
      { d: 4, say: (v) => `Trà ${v.x}0 nghìn, bánh ${v.y}0 nghìn. Phương trình đổi liên tục, đáp số không đổi. Đó là khử Gauss.`, tex: (v) => `${Y(`x=${v.x}`)},\\ ${B(`y=${v.y}`)}\\qquad 3\\cdot${v.x}+${v.y}=${3 * v.x + v.y}\\ \\checkmark` },
    ],
    draw(p, v, k, t) {
      const at = p.axes(34, 22, 290, 320, [-1, 7, -1, 7.8], 'trà', 'bánh'), { rows, line2 } = bill(v, k), hot = k(2) > 0 && k(2) < 1 ? 1 : k(4) > 0 && k(4) < 1 ? 0 : -1;
      const ray = ([a, b, c]: number[], color: string, w: number) => { const n = a * a + b * b, x = (a * c) / n, y = (b * c) / n, s = 20 / sqrt(n); p.line(at(x - b * s, y + a * s), at(x + b * s, y - a * s), color, w); };
      p.clip(34, 22, 290, 320, () => { ray(rows[0], C.yellow, hot === 0 ? 5 : 3); ray(line2, C.blue, hot === 1 ? 5 : 3); });
      const q = at(v.x, v.y); p.ring(q, 10 + 4 * sin(t * 4), alpha(C.green, 0.7), 2); p.dot(q, 6, C.green); p.fade(k(5), () => p.text(`(${v.x}; ${v.y})`, q[0] + 14, q[1] - 12, C.green, 18, 'left', true));
      p.fade(k(1), () => { p.mat(rows.map((r) => r.map((x) => fix(x, 1))), 372, 130, 54, 48, (i) => (i ? C.blue : C.yellow)); p.line([480, 130], [480, 226], C.dim, 1.5); ['trà', 'bánh', 'tiền'].forEach((s, i) => p.text(s, 399 + 54 * i, 118, C.dim, 14)); if (hot >= 0) p.box(372, 134 + 48 * hot, 162, 40, C.pink); });
    },
  },
  'sarrus': {
    title: 'Định thức 3×3 bằng sáu mũi tên', real: 'Thể tích thùng hàng xiêu vẹo, biết ba cạnh', lesson: 'dai-so/dinh-thuc', seed: true,
    steps: [
      { d: 3, say: 'Ba cạnh của một thùng hàng xiêu là ba cột số. Định thức cho biết thể tích của nó.', tex: (v) => `\\det A=${texMat(sar(v), 'vmatrix')}=\\ ?` },
      { d: 3, say: 'Chép lại hai cột đầu sang bên phải.' },
      ...[0, 1, 2].map((i): Step => ({ d: 2.6, say: i ? 'Trượt mũi tên sang phải, làm tiếp.' : 'Ba mũi tên **đi xuống**: nhân ba số nằm trên mũi tên. Các tích này được **cộng**.', tex: (v) => B(diag(sar(v), i, false).join('\\cdot ') + '=' + prod(diag(sar(v), i, false))) })),
      ...[0, 1, 2].map((i): Step => ({ d: 2.6, say: i ? 'Trượt sang phải, làm tiếp.' : 'Ba mũi tên **đi lên**: cũng nhân ba số. Các tích này bị **trừ**.', tex: (v) => PK(diag(sar(v), i, true).join('\\cdot ') + '=' + prod(diag(sar(v), i, true))) })),
      { d: 4, say: 'Tổng xanh trừ tổng hồng. Trị tuyệt đối là thể tích thùng. Ra 0 thì thùng bị ép dẹp. Mẹo này chỉ dùng cho cỡ 3×3.', tex: (v) => `\\det A=${B(sarSum(sar(v), false))}-${PK(sarSum(sar(v), true))}=${Y(sarSum(sar(v), false) - sarSum(sar(v), true))}` },
    ],
    draw(p, v, k) {
      const m = sar(v), x = 40, y = 70, cw = 62, ch = 62, at = (i: number, j: number): P2 => [x + (j + 0.5) * cw, y + (i + 0.5) * ch];
      p.mat(m, x, y, cw, ch, () => C.chalk, true, 28);
      for (const j of [0, 1]) p.fade(k(1), () => m.forEach((r, i) => p.text(r[j], mix(at(i, j)[0], at(i, j + 3)[0] + 14, k(1)), at(i, 0)[1] + 10, C.dim, 28)));
      const put = (i: number, j: number): P2 => { const q = at(i, j); return j > 2 ? [q[0] + 14, q[1]] : q; };
      for (const up of [false, true]) for (let i = 0; i < 3; i++) {
        const u = k(2 + i + (up ? 3 : 0)), a = put(up ? 2 : 0, i), b = put(up ? 0 : 2, i + 2), color = up ? C.pink : C.blue; if (!u) continue;
        const live = u < 1 || (up ? k(8) === 0 && (i === 2 || k(6 + i) === 0) : i === 2 ? k(5) === 0 : k(3 + i) === 0), dy = up ? -20 : 20;
        p.fade(live ? 0.95 : 0.22, () => p.arrow([a[0] - 22, a[1] - dy], [mix(a[0] - 22, b[0] + 22, u), mix(a[1] - dy, b[1] + dy, u)], color, 4));
        const d = diag(m, i, up), row = 96 + (up ? 118 : 0) + 30 * i; p.fade(u * 2 - 1, () => p.text(`${d.join(' × ')} = ${prod(d)}`, 418, row, color, 18, 'left'));
      }
      p.fade(k(2) * 2, () => p.text('Cộng', 418, 66, C.blue, 16, 'left', true)); p.fade(k(5) * 2, () => p.text('Trừ', 418, 184, C.pink, 16, 'left', true));
      p.fade(k(8), () => { const d = sarSum(m, false) - sarSum(m, true); p.box(150, 300, 260, 62, C.yellow, C.dark); p.text(`${sarSum(m, false)} − ${sarSum(m, true)} = ${d}`, 280, 340, C.yellow, 28, 'center', true); });
    },
  },
  'co-dinh-thuc': {
    title: 'Định thức 4×4: co nhỏ dần', real: 'Tính tay bằng định nghĩa mất 24 tích, cách này chỉ vài phép trừ', lesson: 'dai-so/dinh-thuc', seed: true,
    steps: [
      { d: 3.5, say: 'Góc trên trái là 1. Tô dòng đầu và cột đầu: chúng là đồ nghề.' , tex: () => `\\text{số mới}=\\text{số cũ}-${B('\\text{số bên trái}')}\\times${Y('\\text{số ở trên}')}` },
      { d: 7, say: 'Với mỗi ô còn lại: lấy nó trừ đi (số đầu dòng nhân số đầu cột). Bảng 4×4 co thành 3×3.', tex: (v, k) => { const m = chio(v)[0], n = min(8, floor(k(1) * 9)), i = floor(n / 3) + 1, j = (n % 3) + 1; return `${m[i][j]}-${B(sgn(m[i][0]))}\\cdot${Y(sgn(m[0][j]))}=${G(m[i][j] - m[i][0] * m[0][j])}`; } },
      { d: 5, say: 'Lặp lại y hệt: 3×3 co thành 2×2.', tex: (v, k) => { const m = chio(v)[1], n = min(3, floor(k(2) * 4)), i = floor(n / 2) + 1, j = (n % 2) + 1; return `${m[i][j]}-${B(sgn(m[i][0]))}\\cdot${Y(sgn(m[0][j]))}=${G(m[i][j] - m[i][0] * m[0][j])}`; } },
      { d: 4, say: 'Còn 2×2 thì nhân chéo là xong. Góc không phải 1? Đổi chỗ hai dòng, nhớ đổi dấu.', tex: (v) => { const [[a, b], [c, d]] = chio(v)[2]; return `\\det=${sgn(a)}\\cdot${sgn(d)}-${sgn(b)}\\cdot${sgn(c)}=${G(a * d - b * c)}`; } },
    ],
    draw(p, v, k) {
      const ms = chio(v), xs = [24, 264, 446], cw = 45;
      ms.forEach((m, q) => {
        const n = m.length, y = 190 - (n * cw) / 2, x = xs[q], made = q ? k(q) * n * n : 99, use = k(q === 0 ? 0 : q + 1), cur = k(q + 1) < 1 ? min((n - 1) ** 2 - 1, floor(k(q + 1) * (n - 1) ** 2)) : -1;
        p.fade(q ? k(q) * 6 : 1, () => {
          if (q < 2) { p.fade(q ? use * 4 : use, () => { p.box(x + 1, y + 3, n * cw - 2, cw - 6, C.yellow, alpha(C.yellow, 0.13), 1.5); p.box(x + 3, y + cw, cw - 6, (n - 1) * cw - 2, C.blue, alpha(C.blue, 0.13), 1.5); }); }
          p.mat(m, x, y, cw, cw, (i, j) => (i * n + j < made - 0.5 || made > n * n - 0.01 ? (q < 2 && use > 0 ? (i === 0 && j ? C.yellow : j === 0 && i ? C.blue : C.chalk) : q ? C.green : C.chalk) : ''), true, 21);
          if (q < 2 && cur >= 0 && k(q + 1) > 0) { const i = floor(cur / (n - 1)) + 1, j = (cur % (n - 1)) + 1; for (const [a, b, c] of [[i, j, C.green], [i, 0, C.blue], [0, j, C.yellow]] as [number, number, string][]) p.box(x + b * cw + 4, y + a * cw + 4, cw - 8, cw - 8, c, '', 3); }
          if (q) p.text('=', x - 27, 197, C.chalk, 24);
        });
      });
      p.fade(k(3), () => { const [[a, b], [c, d]] = ms[2]; p.line([452, 152], [530, 228], C.green, 3); p.line([530, 152], [452, 228], C.pink, 3); p.text(`det = ${a * d - b * c}`, 280, 350, C.green, 30, 'center', true); });
    },
  },
  'quet-giay': {
    title: 'App quét giấy tờ làm gì?', real: 'Chụp nghiêng tờ giấy, app kéo nó thẳng lại', lesson: 'dai-so/nghich-dao',
    params: { a: ['a', 0.6, 1.4, 0.1, 1.1], b: ['b', -0.8, 0.8, 0.1, 0.6], c: ['c', -0.6, 0.6, 0.1, -0.3], d: ['d', 0.6, 1.4, 0.1, 0.8] },
    steps: [
      { d: 3, say: 'Một tờ giấy nằm ngay ngắn. Hai mũi tên là hai cạnh đơn vị của nó.', tex: () => `I=${texMat([[Y(1), PK(0)], [Y(0), PK(1)]])}` },
      { d: 5, say: 'Chụp nghiêng: ảnh bị bẻ méo. Ma trận $A$ ghi lại hai mũi tên chạy tới đâu. (App thật còn xử lý xa gần; ở đây bỏ qua.)', tex: (v, k) => { const m = lerpM(I2, warp(v), k(1)); return `A=${texMat([[Y(fix(m[0][0])), PK(fix(m[0][1]))], [Y(fix(m[1][0])), PK(fix(m[1][1]))]])}`; } },
      { d: 5, say: 'App nhân với $A^{-1}$: làm ngược lại đúng việc vừa rồi. Tờ giấy thẳng như cũ.', tex: (v) => { const m = warp(v), d = det2(m); return abs(d) < 1e-6 ? '\\det A=0:\\ \\text{không có }A^{-1}' : `A^{-1}=${texMat([[fix(m[1][1] / d), fix(-m[0][1] / d)], [fix(-m[1][0] / d), fix(m[0][0] / d)]])},\\quad A^{-1}A=I`; } },
      { d: 5, say: 'Nhưng nếu chụp ngang mép giấy, cả tờ dẹp thành **một vạch**. Chữ chồng lên nhau, không app nào cứu được.', tex: (v) => `\\det${texMat(flat(v).map((r) => r.map((x) => fix(x))))}=${PK(0)}\\ \\Rightarrow\\ \\text{không có nghịch đảo}` },
    ],
    draw(p, v, k) {
      const m = scan(v, k), S = 88, at = (x: number, y: number): P2 => { const q = apply(m, [x, y]); return [280 + S * q[0], 205 - S * q[1]]; }, bar = (x: number, y: number, w: number, h: number, c: string) => p.path([at(x, y), at(x + w, y), at(x + w, y + h), at(x, y + h)], c, 0, c);
      for (let i = -6; i <= 6; i++) { p.line(at(i / 2, -4), at(i / 2, 4), C.faint, 1); p.line(at(-4, i / 2), at(4, i / 2), C.faint, 1); }
      p.path([at(-1.2, -1.6), at(1.2, -1.6), at(1.2, 1.6), at(-1.2, 1.6)], C.dim, 2, '#F4F7F2');
      bar(-0.9, 1.15, 1.2, 0.2, '#3D2C8D'); [0.8, 0.55, 0.3, 0.05, -0.2].forEach((y, i) => bar(-0.9, y, [1.8, 1.7, 1.8, 1.5, 0.9][i], 0.09, '#8A86A8')); bar(0.25, -1.3, 0.65, 0.5, '#FFA9BC'); bar(-0.9, -1.3, 0.8, 0.5, '#8FD3FF');
      p.arrow(at(0, 0), at(1, 0), '#D9A400', 5); p.arrow(at(0, 0), at(0, 1), '#E0567A', 5);
    },
  },
  'hop-carton': {
    title: 'Hạng: còn lại mấy chiều?', real: 'Ép một thùng carton: hộp, tấm bìa, sợi, chấm', lesson: 'dai-so/hang',
    steps: [
      { d: 3, say: 'Cái hộp có đủ ba chiều. Ba cột của ma trận chỉ ba hướng khác hẳn nhau: hạng **3**.' },
      { d: 4, say: 'Đứng lên hộp cho bẹp. Còn dài và rộng: một **tấm bìa**. Hạng **2**.' },
      { d: 4, say: 'Cuộn chặt tấm bìa. Chỉ còn chiều dài: một **sợi**. Hạng **1**.' },
      { d: 4, say: 'Ép nốt: một **chấm**. Hạng **0**. Mỗi chiều mất đi là thông tin mất hẳn.' },
      { d: 3, say: 'Hạng đếm số chiều còn sống. Bao nhiêu chiều mất đi là số chiều của không gian nghiệm $Ax=0$.' },
    ].map((s) => ({ ...s, tex: (_: Vals, k: (j: number) => number) => `A=${texMat([[Y(fix(1 - k(3))), 0, 0], [0, PK(fix(1 - k(2))), 0], [0, 0, B(fix(1 - k(1)))]])}\\qquad \\text{hạng}=${3 - [1, 2, 3].filter((j) => k(j) === 1).length}` })),
    draw(p, _v, k, t) {
      const s = [1 - k(3), 1 - k(2), 1 - k(1)], eye = view3(0.5 + 0.12 * t, 0.42, 280, 215, 105), at = (q: number[]) => eye(q.map((x, i) => x * s[i]));
      p.path([[-1.6, -1.6, -1], [1.6, -1.6, -1], [1.6, 1.6, -1], [-1.6, 1.6, -1]].map((q) => eye([q[0], q[1], q[2] * (1 - k(1))])), C.faint, 1, 'rgb(0 0 0 / .12)');
      const faces = [0, 1, 2].flatMap((a) => [-1, 1].map((e) => { const [b, c] = [0, 1, 2].filter((i) => i !== a), pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, w]) => { const q = [0, 0, 0]; q[a] = e; q[b] = u; q[c] = w; return at(q); }); return { pts, z: sum(pts.map((q) => q[2])) }; })).sort((a, b) => a.z - b.z);
      faces.forEach((f) => p.path(f.pts, s[1] < 0.05 ? '#C99660' : '#7A5630', s[1] < 0.05 ? 6 : 2, 'rgb(201 150 96 / .8)'));
      p.path([at([-1, -0.12, 1]), at([1, -0.12, 1]), at([1, 0.12, 1]), at([-1, 0.12, 1])], '', 0, 'rgb(244 226 190 / .8)');
      ([[[1.5, 0, 0], C.yellow, 'dài'], [[0, 1.5, 0], C.pink, 'rộng'], [[0, 0, 1.5], C.blue, 'cao']] as [number[], string, string][]).forEach(([q, c, n], i) => { p.arrow(at([0, 0, 0]), at(q), c, 4); p.fade(s[i] * 3, () => { const e = at(q); p.text(n, e[0], e[1] - 8, c, 16); }); });
      if (k(3) === 1) p.dot(eye([0, 0, 0]), 6, C.chalk);
    },
  },
  'rubik': {
    title: 'Xoay khối Rubik bằng ma trận', real: 'Game 3D quay nhân vật bằng đúng ba ma trận này', lesson: 'dai-so/do-hoa',
    params: { q: ['Góc xoay (độ)', 15, 180, 15, 90] },
    steps: [
      { d: 4, say: 'Xoay quanh trục đứng: mặt trên vẫn là mặt trên. Dòng và cột của $z$ vẫn là 0, 0, 1.', tex: (v, k) => axisTex(v, k(0), Rz, 'z') },
      { d: 4, say: 'Lăn quanh trục $x$: lần này dòng và cột của $x$ đứng yên.', tex: (v, k) => axisTex(v, k(1), Rx, 'x') },
      { d: 4, say: 'Lăn quanh trục $y$. Trục nào đứng yên thì dòng, cột của nó không đổi.', tex: (v, k) => axisTex(v, k(2), Ry, 'y') },
      { d: 5, say: 'Hai khối giống hệt. Bên trái xoay $z$ trước rồi $x$. Bên phải xoay $x$ trước rồi $z$.', tex: () => `${Y('R_xR_z')}\\qquad\\text{và}\\qquad ${B('R_zR_x')}` },
      { d: 3, say: (v) => (v.q === 180 ? 'Riêng góc 180 độ thì trùng nhau. Thử góc khác xem.' : 'Kết quả khác nhau. Nhân ma trận **không** đổi chỗ được: thứ tự xoay quan trọng.'), tex: (v) => (v.q === 180 ? 'R_xR_z=R_zR_x' : `${Y('R_xR_z')}\\ne ${B('R_zR_x')}`) },
    ],
    draw(p, v, k) {
      const { z, x, y } = rot(v, k), q = (v.q * PI) / 180, two = ease(k(3) * 5);
      if (two < 1) p.fade(1 - two, () => {
        cube(p, mul(Ry(y), mul(Rx(x), Rz(z))), 280, 205, 82);
        const eye = view3(-2.45, 0.45, 280, 205, 82), on = k(1) === 0 ? 2 : k(2) === 0 ? 0 : 1, e = [0, 0, 0]; e[on] = 2.2; const s = [0, 0, 0]; s[on] = 1.05; p.arrow(eye(s), eye(e), C.dark, 10); p.arrow(eye(s), eye(e), C.yellow, 4); const n = eye(e.map((a) => a * 1.12)); p.text('xyz'[on], n[0], n[1], C.yellow, 20);
      });
      if (two > 0) p.fade(two, () => { const a = part(k(3), 1, 3), b = part(k(3), 2, 3); cube(p, mul(Rx(q * b), Rz(q * a)), 145, 200, 66); cube(p, mul(Rz(q * b), Rx(q * a)), 415, 200, 66); p.text('z trước, x sau', 145, 350, C.yellow, 18); p.text('x trước, z sau', 415, 350, C.blue, 18); p.fade(k(4), () => p.text(v.q === 180 ? '=' : '≠', 280, 215, C.pink, 48, 'center', true)); });
    },
  },
  'di-cho': {
    title: 'Nhân ma trận là đi so giá', real: 'Hai bạn, hai quán: ai mua ở đâu hết bao nhiêu?', lesson: 'dai-so/nhan-ma-tran', seed: true,
    steps: [
      { d: 4, say: 'Bảng trái: mỗi bạn mua mấy trà, mấy bánh. Bảng phải: giá mỗi món ở hai quán (nghìn đồng).', tex: () => `\\underbrace{A}_{\\text{người}\\times\\text{món}}\\ \\underbrace{B}_{\\text{món}\\times\\text{quán}}=\\underbrace{AB}_{\\text{người}\\times\\text{quán}}` },
      ...[0, 1, 2, 3].map((n): Step => ({ d: n ? 3.2 : 4.5, say: `${n < 2 ? 'An' : 'Bình'} mua ở quán ${n % 2 ? '2' : '1'}: **dòng** của ${n < 2 ? 'An' : 'Bình'} gặp **cột** của quán ${n % 2 ? '2' : '1'}. Nhân từng cặp rồi cộng.`, tex: (v) => { const [a, b] = shop(v), i = floor(n / 2), j = n % 2; return `${Y(a[i][0])}\\cdot${B(b[0][j])}+${Y(a[i][1])}\\cdot${B(b[1][j])}=${G(mul(a, b)[i][j])}`; } })),
      { d: 3.5, say: (v) => { const c = mul(...shop(v)); return c.map((r, i) => `${['An', 'Bình'][i]} ${r[0] === r[1] ? 'mua quán nào cũng vậy' : `nên mua ở quán ${r[0] < r[1] ? 1 : 2}`}`).join('. ') + '. Cột "món" ở giữa biến mất: vì thế số cột của A phải bằng số dòng của B.'; } },
    ],
    draw(p, v, k) {
      const [a, b] = shop(v), c = mul(a, b), cur = [1, 2, 3, 4].findIndex((j) => k(j) > 0 && k(j) < 1), cell = 58, xa = 56, xb = 218, xc = 404, y = 150;
      p.mat(a, xa, y, cell - 8, cell, (i) => (cur < 0 || floor(cur / 2) === i ? C.yellow : C.dim), false, 24); p.mat(b, xb, y, cell, cell, (_i, j) => (cur < 0 || cur % 2 === j ? C.blue : C.dim), false, 24); p.text('=', 366, y + 66, C.chalk, 28);
      p.mat(c, xc, y, cell + 6, cell, (i, j) => (k(1 + i * 2 + j) > 0.75 ? C.green : ''), false, 24);
      ['trà', 'bánh'].forEach((s, i) => { p.text(s, xa + 25 + 50 * i, y - 12, C.dim, 15); p.text(s, xb - 10, y + 36 + cell * i, C.dim, 14, 'right'); }); ['An', 'Bình'].forEach((s, i) => p.text(s, xa - 10, y + 36 + cell * i, C.dim, 14, 'right')); [0, 1].forEach((j) => { p.text(`Quán ${j + 1}`, xb + 29 + 58 * j, y - 12, C.dim, 15); p.text(`Quán ${j + 1}`, xc + 32 + 64 * j, y - 12, C.dim, 15); });
      if (cur >= 0) {
        const i = floor(cur / 2), j = cur % 2, u = k(cur + 1); p.box(xa + 2, y + 6 + cell * i, 96, cell - 12, C.yellow, alpha(C.yellow, 0.12), 3); p.box(xb + 6 + cell * j, y + 2, cell - 12, 2 * cell - 4, C.blue, alpha(C.blue, 0.12), 3); p.box(xc + 6 + 64 * j, y + 6 + cell * i, 52, cell - 12, C.green, '', 3);
        for (const m of [0, 1]) { const w = part(u, m, 3), out = part(u, 2, 3), fy = 320, fx = 200 + 170 * m; if (!w) continue; const A = [mix(xa + 25 + 50 * m, fx - 24, w), mix(y + 38 + cell * i, fy, w)], Q = [mix(xb + 29 + cell * j, fx + 24, w), mix(y + 38 + cell * m, fy, w)]; p.fade(1 - out * 0.5, () => { p.text(a[i][m], A[0], A[1], C.yellow, 26, 'center', true); p.text(b[m][j], Q[0], Q[1], C.blue, 26, 'center', true); p.fade(w * 3 - 2, () => { p.text('×', fx, fy, C.chalk, 22); if (m) p.text('+', 285, fy, C.chalk, 26); }); }); }
      }
      p.fade(k(5), () => c.forEach((r, i) => { if (r[0] !== r[1]) p.ring([xc + 32 + 64 * +(r[1] < r[0]), y + 30 + cell * i], 27, C.pink, 3); }));
    },
  },
  'anh-so': {
    title: 'Bức ảnh là một ma trận', real: 'Chỉnh sáng, âm bản, chuyển cảnh trong app chụp hình', lesson: 'dai-so/ma-tran',
    steps: [
      { d: 3, say: 'Một tấm ảnh nhỏ, 10×10 ô.' },
      { d: 4, say: 'Mỗi ô thật ra là **một con số**: 0 là đen, 255 là trắng. Cả tấm ảnh là một ma trận $A$.', tex: () => 'A=(a_{ij}),\\quad a_{ij}=\\text{độ sáng ở dòng }i,\\text{ cột }j' },
      { d: 4, say: 'Kéo thanh độ sáng: cộng cùng một số vào mọi ô. Vượt 255 thì dừng ở 255.', tex: (_v, k) => `A+${Y(round(90 * sin(PI * k(2))))}\\,J` },
      { d: 4, say: 'Bộ lọc âm bản: lấy 255 trừ từng ô.', tex: () => `${PK('255')}\\,J-A` },
      { d: 5, say: 'Hiệu ứng mờ dần sang cảnh khác: trộn hai ma trận, tỉ lệ đổi theo thời gian.', tex: (_v, k) => `${Y((1 - k(4)).toFixed(2))}\\,A+${B(k(4).toFixed(2))}\\,B` },
      { d: 3, say: 'Cộng hai ma trận và nhân với một số: bạn vẫn dùng mỗi ngày mà không biết.' },
    ],
    draw(p, _v, k) {
      const s = 34, x = 110, y = 22, neg = min(1, 4 * k(3)) * (1 - ease(k(3) * 4 - 3)), num = k(1) * (1 - 0.55 * k(4));
      SMILE.forEach((r, i) => r.forEach((a, j) => { let q = min(255, a + 90 * sin(PI * k(2))); q = mix(q, 255 - q, neg); q = round(mix(q, HEART[i][j], k(4))); const X = x + s * j, Q = y + s * i; p.c.fillStyle = `rgb(${q} ${q} ${q})`; p.c.fillRect(X, Q, s + 0.5, s + 0.5); p.fade(num, () => p.text(q, X + s / 2, Q + s / 2 + 5, q > 120 ? '#17483B' : '#F4F7F2', 13)); }));
      p.box(x - 4, y - 4, 10 * s + 8, 10 * s + 8, C.dim, '', 2);
    },
  },
  'cu-hanh': {
    title: 'Duỗi thẳng củ hành', real: 'Cắt khoanh hành tây, duỗi từng vòng ra thành tam giác', lesson: 'giai-tich/the-tich-vo-tru',
    params: { n: ['Số vòng', 4, 40, 1, 9] },
    steps: [
      { d: 3, say: 'Một khoanh hành tròn, gồm nhiều vòng lồng nhau.', tex: () => '\\text{Diện tích hình tròn}=\\ ?' },
      { d: 6, say: 'Cắt một đường từ tâm ra vỏ, rồi duỗi từng vòng cho thẳng. Vòng bán kính $x$ dài $2\\pi x$.', tex: () => `\\text{một vòng}\\approx ${Y('2\\pi x')}\\cdot ${PK('\\Delta x')}` },
      { d: 4, say: 'Xếp chồng lên nhau thành bậc thang. Kéo **Số vòng** lên: bậc thang mịn dần thành **tam giác**.', tex: (v) => `\\sum 2\\pi x\\,\\Delta x\\qquad(${v.n}\\text{ vòng})` },
      { d: 4, say: 'Đáy dài $2\\pi r$, cao $r$. Diện tích tam giác chính là diện tích hình tròn.', tex: () => `\\int_0^r 2\\pi x\\,dx=\\tfrac12\\cdot ${Y('2\\pi r')}\\cdot ${PK('r')}=${G('\\pi r^2')}` },
      { d: 3.5, say: 'Làm y hệt với khối tròn xoay: bóc từng lớp vỏ, duỗi ra thành tấm dài $2\\pi x$, cao $f(x)$, rồi cộng lại.', tex: () => 'V=\\int_a^b 2\\pi x\\,f(x)\\,dx' },
    ],
    draw(p, v, k) {
      const R = 80, n = v.n, u = k(1), bend = 1 - u, base = 300, w = R / n;
      for (let i = n; i >= 1; i--) {
        const r = R * (i - 0.5) / n, L = 2 * PI * r, c = bend / r, y0 = mix(base - 60 - (R - r), base - (R - r), u), pts = seq(60, (j) => { const s = (j / 60 - 0.5) * L; return c < 1e-6 ? [280 + s, y0] : [280 + sin(s * c) / c, y0 - (1 - cos(s * c)) / c]; });
        p.c.lineCap = 'butt'; p.path(pts, i % 2 ? '#C9A4E8' : '#F3E3FF', w + 0.4); p.c.lineCap = 'round';
      }
      p.fade(k(3), () => { p.path([[280 - PI * R, base], [280 + PI * R, base], [280, base - R]], C.green, 4); p.arrow([280, base + 34], [280 - PI * R, base + 34], C.yellow, 3); p.arrow([280, base + 34], [280 + PI * R, base + 34], C.yellow, 3); p.box(236, base + 18, 88, 32, C.board, C.board, 0); p.text('2πr', 280, base + 41, C.yellow, 22); p.line([280, base], [280, base - R], '#C2185B', 3, [6, 5]); p.text('r', 296, base - R / 2 + 12, '#C2185B', 24, 'center', true); });
      p.fade(1 - u * 2, () => { p.line([280, base - 60 - R], [280, base - 60 - 2 * R - 14], C.pink, 3, [6, 5]); p.text('đường cắt', 292, base - 60 - 2 * R - 6, C.pink, 16, 'left'); });
    },
  },
  'toc-ke': {
    title: 'Kim đồng hồ tốc độ', real: 'Xe đang tăng tốc, kim chỉ bao nhiêu ngay lúc này?', lesson: 'giai-tich/dao-ham',
    params: { a: ['Thời điểm t (giây)', 1, 3, 0.5, 2] },
    steps: [
      { d: 5, say: 'Xe đi từ đèn đỏ, nhanh dần. Đồ thị ghi quãng đường theo thời gian.', tex: () => 's(t)=2t^2\\ \\text{(mét)}' },
      { d: 4, say: 'Tốc độ **trung bình** trong 2 giây tới: quãng đường chia thời gian. Đó là độ dốc của đường hồng.', tex: (v) => slope(v, 2) },
      { d: 7, say: 'Rút khoảng thời gian ngắn lại, ngắn nữa. Đường hồng áp sát đường cong, con số đứng dần.', tex: (v, k) => slope(v, gap(k(2))) },
      { d: 4, say: 'Con số nó tiến tới là tốc độ **ngay lúc đó**: đạo hàm. Kim đồng hồ chỉ đúng số này.', tex: (v) => `s'(${Y(fix(v.a))})=4\\cdot ${Y(fix(v.a))}=${G(fix(4 * v.a))}\\text{ m/s}\\approx ${G(fix(14.4 * v.a, 0))}\\text{ km/h}` },
    ],
    draw(p, v, k) {
      const at = p.axes(44, 20, 270, 250, [0, 5.2, 0, 56], 'giây', 'mét', [1, 10]), s = (t: number) => 2 * t * t, h = k(1) ? (k(2) ? gap(k(2)) : 2) : 0, T = k(1) ? v.a + h : k(0) * v.a;
      p.path(seq(80, (i) => at((i / 80) * 5.2, s((i / 80) * 5.2))), C.faint, 3); p.path(seq(60, (i) => at((i / 60) * T, s((i / 60) * T))), C.chalk, 3.5);
      const m = 4 * v.a + 2 * h, speed = k(1) ? m : 4 * T;
      p.fade(k(1), () => { p.clip(44, 14, 270, 256, () => p.line(at(v.a - 3, s(v.a) - 3 * m), at(v.a + 4, s(v.a) + 4 * m), k(3) ? C.green : C.pink, 3)); if (h > 0.12) { p.line(at(v.a, s(v.a)), at(v.a + h, s(v.a)), C.dim, 1.5, [5, 4]); p.line(at(v.a + h, s(v.a)), at(v.a + h, s(v.a + h)), C.dim, 1.5, [5, 4]); } p.dot(at(v.a + h, s(v.a + h)), 6, C.pink); });
      p.dot(at(k(1) ? v.a : T, s(k(1) ? v.a : T)), 7, C.yellow);
      const g = [442, 150], q = (kmh: number) => PI * (1.2 - 1.4 * clamp(kmh / 100)); p.ring(g, 92, C.dim, 3, C.dark);
      for (let i = 0; i <= 100; i += 10) { const a = q(i), big = i % 20 === 0; p.line([g[0] + 84 * cos(a), g[1] - 84 * sin(a)], [g[0] + (big ? 70 : 76) * cos(a), g[1] - (big ? 70 : 76) * sin(a)], C.chalk, big ? 3 : 1.5); if (big) p.text(i, g[0] + 55 * cos(a), g[1] - 55 * sin(a) + 5, C.chalk, 14); }
      const a = q(speed * 3.6); p.line(g, [g[0] + 74 * cos(a), g[1] - 74 * sin(a)], k(1) && !k(3) ? C.pink : C.green, 5); p.dot(g, 8, C.chalk); p.text(fix(speed * 3.6, 0), g[0], g[1] + 48, C.yellow, 26, 'center', true); p.text('km/h', g[0], g[1] + 68, C.dim, 14);
      p.line([20, 366], [540, 366], C.dim, 3); for (let i = 0; i <= 50; i += 10) { p.line([40 + 9.4 * i, 366], [40 + 9.4 * i, 374], C.dim, 2); p.text(`${i} m`, 40 + 9.4 * i, 391, C.dim, 13); }
      const car = (d: number, color: string, f: number) => p.fade(f, () => { const X = 40 + 9.4 * d; p.box(X - 26, 336, 52, 18, color, color, 0, 6); p.box(X - 15, 323, 30, 18, color, color, 0, 7); for (const e of [-14, 14]) { p.dot([X + e, 356], 8, '#0B1F19'); p.dot([X + e, 356], 3, C.chalk); } });
      if (k(1) && h > 0.05) car(s(v.a + h), C.pink, 0.55); car(s(k(1) ? v.a : T), C.yellow, 1);
    },
  },
  'duong-bay': {
    title: 'Vì sao máy bay bay đường cong?', real: 'Đường bay thẳng trên bản đồ hóa ra dài hơn', lesson: 'dai-so/vecto-duong-thang',
    choices: { city: ['Từ Hà Nội tới', CITY.map((c) => c[0])] },
    steps: [
      { d: 5, say: 'Trên bản đồ phẳng, đường hồng thẳng tắp trông ngắn hơn. Máy bay vàng lại bay vòng. Phi công nhầm chăng?', tex: () => `${PK('\\text{thẳng trên bản đồ}')}\\quad\\text{và}\\quad ${Y('\\text{đường máy bay chọn}')}` },
      { d: 5, say: 'Cuộn bản đồ lại thành quả địa cầu, nhìn thẳng xuống giữa đường bay.' },
      { d: 5, say: 'Giờ thì rõ: đường vàng mới **thẳng**, đường hồng đi vòng.', tex: (v) => { const f = flight(v); return `${Y(km(f.short) + '\\text{ km}')}\\quad<\\quad ${PK(km(f.long) + '\\text{ km}')}`; } },
      { d: 5, say: 'Tính bằng vectơ: nối tâm Trái Đất với hai thành phố, lấy **tích vô hướng** ra góc, nhân bán kính 6371 km.', tex: (v) => { const f = flight(v); return `\\cos\\theta=\\vec u\\cdot\\vec v=${fix(f.dot, 3)}\\Rightarrow\\theta=${fix(f.w / rad, 1)}^\\circ,\\quad 6371\\cdot\\theta_{\\text{rad}}=${Y(km(f.short) + '\\text{ km}')}`; } },
    ],
    draw(p, v, k) {
      const f = flight(v), mid = f.great(0.5), u = k(1), lon0 = HN[1] + wrapLon(f.c[1] - HN[1]) / 2, R = 172, cx = 280, cy = 200;
      const cl = lon0 + wrapLon(mid[0] - lon0) * u, ct = mid[1] * u * rad;
      const put = (lon: number, lat: number): [number, number, number] => {
        const d = wrapLon(lon - cl), q = unit(d, lat), y = q[2] * cos(ct) - q[0] * sin(ct), z = q[0] * cos(ct) + q[2] * sin(ct), F = [d * 1.62, merc(clamp(lat, -72, 78)) * 93 - merc(mid[1] * 0.6) * 93 * (1 - u)];
        return [cx + mix(F[0], R * q[1], u), cy - mix(F[1], R * y, u), u < 0.35 ? (lat > 77 || lat < -70 ? -1 : 1) : z + (1 - u) * 1.4];
      };
      const trail = (g: (s: number) => number[], n: number, color: string, w: number) => { let run: number[][] = [], last = 0; for (let i = 0; i <= n; i++) { const [a, b] = g(i / n), q = put(a, b), d = wrapLon(a - cl); if (q[2] < 0 || (i && abs(d - last) > 180)) { if (run.length > 1) p.path(run, color, w); run = []; } if (q[2] >= 0) run.push(q); last = d; } if (run.length > 1) p.path(run, color, w); };
      p.fade(u * 1.5 - 0.5, () => p.ring([cx, cy], R, C.dim, 2, C.dark));
      for (let a = -180; a < 180; a += 20) trail((s) => [a, -78 + 156 * s], 30, C.faint, 1); for (let b = -60; b <= 60; b += 20) trail((s) => [cl - 179.5 + 359 * s, b], 60, C.faint, 1);
      for (const l of LAND) trail((s) => { const i = round(s * (l.length / 2 - 1)); return [l[2 * i], l[2 * i + 1]]; }, l.length / 2 - 1, 'rgb(165 235 176 / .75)', 1.4);
      const go = k(0) < 1 ? k(0) : k(1) < 1 ? 1 : k(2) > 0 ? k(2) : 0; trail(f.great, 90, alpha(C.yellow, 0.35), 2); trail(f.rhumb, 90, alpha(C.pink, 0.35), 2);
      const G1 = min(1, (go * f.long) / f.short); trail((s) => f.great(s * G1), 90, C.yellow, 4); trail((s) => f.rhumb(s * go), 90, C.pink, 4);
      const plane = (g: (s: number) => number[], s: number, color: string) => { const a = put(...(g(max(0, s - 0.01)) as P2)), b = put(...(g(min(1, s + 0.01)) as P2)); if (b[2] < 0) return; const q = Math.atan2(b[1] - a[1], b[0] - a[0]), P = put(...(g(s) as P2)), tr = (X: number, Q: number) => [P[0] + 1.35 * (X * cos(q) - Q * sin(q)), P[1] + 1.35 * (X * sin(q) + Q * cos(q))]; p.path([[11, 0], [7, 2], [2, 2], [-3, 10], [-5, 10], [-3, 2], [-8, 2], [-10, 5], [-11, 5], [-10, 0], [-11, -5], [-10, -5], [-8, -2], [-3, -2], [-5, -10], [-3, -10], [2, -2], [7, -2]].map(([X, Q]) => tr(X, Q)), C.dark, 1, color); };
      plane(f.rhumb, go, C.pink); plane(f.great, G1, C.yellow);
      for (const c of [HN, f.c]) { const q = put(c[1], c[2]); if (q[2] >= 0) { p.dot(q, 5, C.chalk); p.box(clamp(q[0] - 46, 2, W - 94), q[1] + 9, 92, 22, '', alpha('#0F352B', 0.75), 0); p.text(c[0], clamp(q[0], 48, W - 48), q[1] + 26, C.chalk, 16, 'center', true); } }
      p.fade(k(2) * 2 - 1, () => { p.text(`${kmT(f.short)} km`, 12, 34, C.yellow, 19, 'left', true); p.text(`${kmT(f.long)} km`, 12, 60, C.pink, 19, 'left', true); });
    },
  },
  'xet-nghiem': {
    title: 'Xét nghiệm dương tính, có bệnh thật không?', real: '1000 người đi xét nghiệm một bệnh hiếm', lesson: 'xac-suat/bayes',
    params: { p: ['Tỉ lệ có bệnh (%)', 0.5, 20, 0.5, 1], s: ['Có bệnh thì báo dương (%)', 50, 100, 5, 90], f: ['Khỏe mà báo dương nhầm (%)', 1, 20, 1, 5] },
    steps: [
      { d: 3, say: 'Mỗi chấm là một người. Tất cả 1000 người.' },
      { d: 4, say: (v) => `${crowd(v).sick} người thật sự có bệnh (hồng).`, tex: (v) => `P(\\text{bệnh})=${PK(fix(v.p / 100, 4))}` },
      { d: 4, say: (v) => { const c = crowd(v); return `Xét nghiệm: ${c.hit} người bệnh báo dương. Nhưng ${c.wrong} người **khỏe** cũng báo dương (vàng), vì người khỏe đông hơn nhiều.`; }, tex: (v) => { const c = crowd(v); return `${PK(c.hit)}\\text{ dương thật},\\quad ${Y(c.wrong)}\\text{ dương giả}`; } },
      { d: 5, say: 'Gom riêng những người có kết quả dương lại. Bạn là **một** trong số họ.' },
      { d: 4.5, say: 'Bao nhiêu phần là hồng? Đó là xác suất bạn có bệnh khi đã dương tính. Kéo các thanh để thấy bệnh càng hiếm, số này càng nhỏ.', tex: (v) => { const c = crowd(v); return `P(\\text{bệnh}\\mid +)=\\frac{${PK(c.hit)}}{${PK(c.hit)}+${Y(c.wrong)}}=${G(fix((100 * c.hit) / max(1, c.all), 1))}\\%`; } },
    ],
    draw(p, v, k) {
      const c = crowd(v), cols = max(6, Math.ceil(sqrt(c.all * 1.6))), g = min(26, 440 / cols, 250 / Math.ceil(c.all / cols)), rows = Math.ceil(c.all / cols), spot = (i: number) => (i * 389 + 211) % 1000;
      for (let i = 0; i < 1000; i++) {
        const q = spot(i), x0 = 27 + 13 * (q % 40), y0 = 40 + 13 * floor(q / 40), sick = i < c.sick, hit = i < c.hit, wrong = i >= c.sick && i < c.sick + c.wrong, pos = hit || wrong, n = hit ? i : c.hit + i - c.sick;
        let color: string = C.dim; if (sick && k(1) > (i / max(1, c.sick)) * 0.8) color = C.pink; if (wrong && k(2) > 0.3 + ((i - c.sick) / max(1, c.wrong)) * 0.6) color = C.yellow;
        const u = pos ? k(3) : 0, x = mix(x0, 280 + g * ((n % cols) - (cols - 1) / 2), u), y = mix(y0, 190 + g * (floor(n / cols) - (rows - 1) / 2), u);
        p.fade(pos ? 1 : 1 - k(3) * 0.9, () => { p.dot([x, y], mix(4, min(10, g * 0.38), u), color); if (pos && k(2) > 0.3 && u < 1) p.ring([x, y], 6.5, color, 1.5); });
      }
      p.fade(k(4), () => { const w = 440, a = c.all ? c.hit / c.all : 0; p.box(60, 350, w, 24, '', C.yellow, 0, 4); p.box(60, 350, max(2, w * a * k(4)), 24, '', C.pink, 0, 4); p.text(`${fix(100 * a, 1)}% có bệnh thật`, 280, 342, C.chalk, 18, 'center', true); });
    },
  },
  'o-vuong': {
    title: 'Đường thẳng có ô vuông nhỏ nhất', real: 'Đoán giá cuốc xe theo số km', lesson: 'xac-suat/hoi-quy', seed: true,
    steps: ([
      { d: 3, say: 'Sáu cuốc xe đã đi. Xa hơn thì đắt hơn, nhưng không đều.' },
      { d: 3.5, say: 'Kẻ đại một đường để đoán giá. Đoạn đứng là phần đoán **sai** của từng cuốc.', tex: (v, k) => `\\hat y=${fix(guess(v, k)[0], 1)}${guess(v, k)[1] < 0 ? '' : '+'}${fix(guess(v, k)[1], 1)}\\,x` },
      { d: 3.5, say: 'Dựng ô vuông trên mỗi đoạn sai. Sai gấp đôi thì ô to gấp bốn: sai nhiều bị phạt nặng.' },
      { d: 6, say: 'Xoay đường thẳng sao cho **tổng diện tích** các ô nhỏ nhất.' },
      { d: 5, say: 'Lệch khỏi đó một chút, về phía nào thì tổng cũng tăng. Đây là đường bình phương tối thiểu.' },
      { d: 3, say: (v) => { const [a, b] = best(rides(v)); return `Đọc được: mỗi km thêm khoảng ${fix(b, 1)} nghìn. Đi 10 km thì đoán khoảng ${fix(a + 10 * b, 0)} nghìn.`; } },
    ] as Step[]).map((s, i): Step => (i < 2 ? s : { ...s, tex: (v: Vals, k: (j: number) => number) => `\\sum(y_i-\\hat y_i)^2=${PK(fix(sse(rides(v), guess(v, k)), 0))}\\qquad \\hat y=${fix(guess(v, k)[0], 1)}${guess(v, k)[1] < 0 ? '' : '+'}${fix(guess(v, k)[1], 1)}\\,x` })),
    draw(p, v, k) {
      const d = rides(v), g = guess(v, k), at = p.axes(46, 16, 490, 330, [0, 10.5, 0, 82], 'km', 'nghìn đồng', [1, 10]), low = sse(d, best(d));
      p.fade(k(1), () => p.clip(46, 16, 490, 330, () => {
        d.forEach(([x, y]) => { const a = at(x, y), b = at(x, g[0] + g[1] * x), s = abs(a[1] - b[1]) * k(2), top = min(a[1], b[1]), left = y > g[0] + g[1] * x ? a[0] - s : a[0]; if (k(2)) p.box(left, top, s, abs(a[1] - b[1]), alpha(C.pink, 0.9), alpha(C.pink, 0.25), 1.5, 0); p.line(a, b, C.pink, 3); });
        p.line(at(0, g[0]), at(10.5, g[0] + 10.5 * g[1]), sse(d, g) < low * 1.001 ? C.green : C.yellow, 4);
      }));
      d.forEach((q, i) => p.fade(k(0) * 7 - i, () => p.dot(at(...q), 7, C.chalk)));
      p.fade(k(5), () => { const y = g[0] + 10 * g[1]; p.line(at(10, 0), at(10, y), C.green, 2, [6, 5]); p.dot(at(10, y), 8, C.green); });
    },
  },
  'bia-ban': {
    title: 'Lệch và tản: hai kiểu bắn trượt', real: 'Hai xạ thủ: ai giỏi hơn?', lesson: 'xac-suat/uoc-luong', seed: true,
    steps: [
      { d: 4, say: 'Xạ thủ A: các phát chụm lại, nhưng chụm **sai chỗ**. Súng bị lệch ngắm.' },
      { d: 4, say: 'Xạ thủ B: trung bình thì gần tâm, nhưng mỗi phát **tản** một nơi.' },
      { d: 4.5, say: 'Mũi tên là **độ chệch**: tâm chụm cách hồng tâm bao xa. Vòng nét đứt là **độ tản** quanh tâm chụm.', tex: () => `\\text{sai số}=${Y('\\text{độ chệch}^2')}+${B('\\text{phương sai}')}` },
      { d: 4.5, say: 'Cộng hai phần lại mới ra ai trượt nhiều hơn. Một ước lượng tốt cần cả hai đều nhỏ.', tex: (v) => archers(v).map((d, i) => { const s = spread(d); return `\\text{${'AB'[i]}: }${Y(fix(s.bias, 1))}+${B(fix(s.vari, 1))}=${fix(s.bias + s.vari, 1)}`; }).join('\\qquad ') },
      { d: 4, say: 'A chỉ cần chỉnh lại ống ngắm. B thì phải bắn nhiều phát rồi lấy trung bình: lấy thêm số liệu làm giảm độ tản, không sửa được độ chệch.' },
    ],
    draw(p, v, k) {
      archers(v).forEach((d0, q) => {
        const cx = 145 + 270 * q, cy = 180, S = 40, s0 = spread(d0), fixd = q ? 1 - 0.7 * k(4) : 1, d = d0.map((a) => (q ? a.map((x, i) => s0.m[i] + (x - s0.m[i]) * fixd) : a.map((x, i) => x - s0.m[i] * k(4)))), s = spread(d), at = (a: number[]): P2 => [cx + S * a[0], cy - S * a[1]];
        [3, 2.25, 1.5, 0.75].forEach((r, i) => p.ring([cx, cy], r * S, C.dim, 1.5, i === 3 ? '#C81E27' : i % 2 ? '#1F5A4A' : '#123F33')); p.text(q ? 'Xạ thủ B' : 'Xạ thủ A', cx, 34, C.chalk, 20, 'center', true);
        d.forEach((a, i) => { const u = clamp(k(q) * 14 - i); p.fade(u * 3, () => p.dot([mix(280, at(a)[0], ease(u)), mix(400, at(a)[1], ease(u))], 5.5, C.chalk)); });
        p.fade(k(2), () => { p.arrow([cx, cy], at(s.m), C.yellow, 4); p.c.setLineDash([6, 5]); p.ring(at(s.m), S * sqrt(s.vari), C.blue, 3); p.c.setLineDash([]); });
        p.fade(k(3), () => { const x = cx - 100, w = 34; p.box(x, 320, max(1, s.bias * w), 22, '', C.yellow, 0, 0); p.box(x + s.bias * w, 320, max(1, s.vari * w), 22, '', C.blue, 0, 0); p.text('chệch² + tản', x, 364, C.dim, 15, 'left'); });
      });
    },
  },
};
function shop(v: Vals): [Mat, Mat] { const q = ints(v.seed + 7, 4, 1, 4), r = ints(v.seed + 70, 4, 3, 8); return [[q.slice(0, 2), q.slice(2)], [[r[0] * 5, r[1] * 5], [r[2] * 5, r[3] * 5]]]; }
function gap(u: number) { return 2 * 0.004 ** u; }
function slope(v: Vals, h: number) { const d = h < 0.1 ? 3 : 2; return `\\frac{s(${fix(v.a + h, d)})-s(${Y(fix(v.a))})}{${PK(fix(h, d))}}=${PK(fix(4 * v.a + 2 * h, 2))}\\text{ m/s}`; }

export const total = (s: Story) => s.steps.reduce((a, x) => a + x.d, 0);
/** Progress of each step at time t. The last tenth of a step holds still, so that the eye can rest. */
export const clock = (s: Story, t: number) => { const at: number[] = []; let a = 0; for (const x of s.steps) { at.push(a); a += x.d; } return (j: number) => (j >= s.steps.length ? 0 : ease((t - at[j]) / (s.steps[j].d * 0.86))); };
export const stepAt = (s: Story, t: number) => { let a = 0; for (let i = 0; i < s.steps.length; i++) { a += s.steps[i].d; if (t < a - 1e-6) return i; } return s.steps.length - 1; };
export const startVals = (s: Story, c: Vals = {}): Vals => ({ seed: 1, ...Object.fromEntries(Object.entries(s.params ?? {}).map(([k, p]) => [k, p[4]])), ...Object.fromEntries(Object.keys(s.choices ?? {}).map((k) => [k, 0])), ...c });

// Compiles a typed formula such as "x^2 sin(a x)" to a function. No eval: learners can type here.
export type Vars = Record<string, number>;
type Node = (v: Vars) => number;
const FN: Record<string, (x: number) => number> = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, exp: Math.exp, ln: Math.log, log: Math.log10, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, sign: Math.sign, floor: Math.floor };
const FN_NAMES = Object.keys(FN).sort((a, b) => b.length - a.length);

export function compile(src: string): Node {
  // "a sin(x)" is a times sin(x), not asin(x).
  const s = src.replace(/(^|[^a-z])([a-z])\s+(?=[a-z(\d])/gi, '$1$2*').replace(/\s+/g, '').replace(/\*\*/g, '^').replace(/π/g, 'pi').replace(/(\d),(\d)/g, '$1.$2');
  let i = 0;
  const fail = (): never => { throw new Error(`Không hiểu công thức ở vị trí ${i + 1}.`); };
  const eat = (c: string) => (s[i] === c ? (i++, true) : false);
  const add = (): Node => { let l = mul(); for (;;) { const a = l; if (eat('+')) { const b = mul(); l = (v) => a(v) + b(v); } else if (eat('-')) { const b = mul(); l = (v) => a(v) - b(v); } else return l; } };
  const mul = (): Node => {
    let l = unary();
    for (;;) {
      const a = l;
      if (eat('*')) { const b = unary(); l = (v) => a(v) * b(v); }
      else if (eat('/')) { const b = unary(); l = (v) => a(v) / b(v); }
      else if (i < s.length && /[a-z(\d]/i.test(s[i])) { const b = pow(); l = (v) => a(v) * b(v); }
      else return l;
    }
  };
  const unary = (): Node => { if (eat('-')) { const a = unary(); return (v) => -a(v); } eat('+'); return pow(); };
  const pow = (): Node => { const a = atom(); if (!eat('^')) return a; const b = unary(); return (v) => a(v) ** b(v); };
  const atom = (): Node => {
    const n = s.slice(i).match(/^(\d+\.?\d*|\.\d+)/);
    if (n) { i += n[0].length; const k = Number(n[0]); return () => k; }
    if (eat('(')) { const a = add(); if (!eat(')')) fail(); return a; }
    if (eat('|')) { const a = add(); if (!eat('|')) fail(); return (v) => Math.abs(a(v)); }
    const f = FN_NAMES.find((k) => s.startsWith(k + '(', i));
    if (f) { i += f.length + 1; const a = add(); if (!eat(')')) fail(); return (v) => FN[f](a(v)); }
    if (s.startsWith('pi', i)) { i += 2; return () => Math.PI; }
    const c = s[i];
    if (!c || !/[a-z]/i.test(c)) fail();
    i++;
    return (v) => (c in v ? v[c] : c === 'e' ? Math.E : NaN);
  };
  const out = add();
  if (i < s.length) fail();
  return out;
}
export const fnOf = (src: string, name = 'x') => { const f = compile(src); return (x: number, more: Vars = {}) => f({ ...more, [name]: x }); };

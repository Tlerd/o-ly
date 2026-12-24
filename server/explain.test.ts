import assert from 'node:assert/strict';
import { test } from 'node:test';
import { figure, paint, parseFormulas } from './explain.ts';

test('paint colors a piece only where it stands alone', () => {
  assert.equal(paint('\\alpha a', ['a'], ['#1']), '\\alpha {\\textcolor{#1}{a}}');
  assert.equal(paint('\\frac1n', ['n'], ['#1']), '\\frac1{\\textcolor{#1}{n}}');
});
test('the longest piece wins', () => assert.equal(paint('x^2+x', ['x', 'x^2'], ['#1', '#2']), '{\\textcolor{#2}{x^2}}+{\\textcolor{#1}{x}}'));
test('parseFormulas reads every kind of line', () => {
  const [f] = parseFormulas('- **A**: $y=ax$.\n  ~ Say.\n  > a | slope\n  + a=2[-1..3/0.5]\n  = y=[[a]]x | step\n  # 0..1 0..2: curve a*x @1');
  assert.deepEqual(f.note, { say: 'Say.', parts: [['a', 'slope']], sliders: [{ name: 'a', value: 2, lo: -1, hi: 3, step: 0.5 }], steps: [['y=[[a]]x', 'step']], fig: '0..1 0..2: curve a*x @1' });
  assert.deepEqual(figure(f.note!.fig, { a: 2 }).shapes[0].pts.at(-1), [1, 2]);
  assert.throws(() => parseFormulas('- x\n  ? what'));
});

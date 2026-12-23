import { test } from 'node:test';
import assert from 'node:assert/strict';
import { closeEnough, grade, parseNumber, parseQuestions, show, answers } from './quiz.ts';
import * as m from './mathlib.ts';

const close = (a: number, b: number, t = 1e-7) => assert.ok(Math.abs(a - b) <= t, `${a} != ${b}`);

test('parseNumber reads student notation', () => {
  for (const [s, v] of [['3/4', 0.75], ['1,5', 1.5], ['2pi', 2 * Math.PI], ['-π/2', -Math.PI / 2], ['sqrt(2)/2', Math.SQRT1_2], ['e^2', Math.E ** 2], ['5%', 0.05], ['-2^2', -4], ['2ln(3)', 2 * Math.log(3)], ['1e-3', 0.001], ['2(3+1)', 8]] as const) close(parseNumber(s), v, 1e-12);
  for (const s of ['', 'abc', '1+', '2)', 'process.exit()']) assert.ok(Number.isNaN(parseNumber(s)), s);
});
test('tolerance: integers strict, decimals 1%', () => {
  assert.ok(!closeEnough(11.9, 12)); assert.ok(closeEnough(0.023, 0.02295)); assert.ok(!closeEnough(0.02, 0.0228)); assert.ok(closeEnough(0, 0)); assert.ok(!closeEnough(NaN, 0));
});
test('question format: numeric, blanks, choices', () => {
  const [a, b] = parseQuestions('? 1 a=2..6 b=-3..3!0 n:=a*b\nTính $[[a]]x [[+b]]$.\n= n ; a\nl: $n$ ; $a$\nv: [a*b, a]\nk: biết nhân\ns: Bước\n- gạch đầu dòng\n? 2\nChọn?\n* Đúng\n- Sai\nk: kk\ns: ss');
  assert.equal(a.solution, 'Bước\n- gạch đầu dòng');
  const w = answers(a, 7);
  assert.equal(grade(a, 7, w.map(String)).correct, true);
  assert.equal(grade(a, 7, [String(w[0]), '99']).correct, false);
  assert.deepEqual(show(a, 7), show(a, 7));
  const s = show(b, 3), i = s.options!.indexOf('Đúng');
  assert.equal(grade(b, 3, [String(i)]).correct, true);
  assert.equal(grade(b, 3, ['']).correct, false);
});
test('mathlib agrees with known values', () => {
  close(m.D((x) => x ** 3, 2), 12, 1e-6); close(m.I((x) => 1 / Math.sqrt(x), 0, 1), 2, 1e-6); close(m.I((x) => Math.exp(-x * x), -Infinity, Infinity), Math.sqrt(Math.PI), 1e-7);
  close(m.Phi(1.96), 0.9750021, 1e-6); close(m.tinv(0.975, 10), 2.228139, 1e-5); close(m.chi2inv(0.95, 5), 11.0705, 1e-3); close(m.Finv(0.95, 3, 10), 3.70826, 1e-4);
  close(m.det([[2, 1, 0], [1, 3, 1], [0, 1, 4]]), 18); assert.deepEqual(m.eig([[2, 0], [0, 5]]).map(Math.round), [5, 2]); close(m.eig([[1, 2], [3, 0]])[0], 3, 1e-9);
  close(m.ode((_, y) => y, 0, 1, 1), Math.E, 1e-9); close(m.gamma(5), 24, 1e-8);
});

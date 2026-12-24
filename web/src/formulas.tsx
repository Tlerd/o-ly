import katex from 'katex';
import { useEffect, useMemo, useRef, useState } from 'react';
import { bare, figure, paint, parseFormulas, segments, type Formula, type Note } from '../../server/explain.ts';
import { fill } from '../../server/quiz.ts';
import { C, H, Pen, W } from './stories/pen.ts';
import { Safe, Text } from './ui';

const COLORS = [C.yellow, C.blue, C.pink, C.green, '#CDB4FF', '#FFB87A'];
const tex = (s: string, block = false) => katex.renderToString((block ? '' : '\\displaystyle ') + s, { throwOnError: false, displayMode: block, strict: 'ignore' });
const nice = (span: number) => { const p = 10 ** Math.floor(Math.log10(span / 6)), m = span / 6 / p; return (m > 5 ? 10 : m > 2 ? 5 : m > 1 ? 2 : 1) * p; };

export function Figure({ src, env }: { src: string; env: Record<string, number> }) {
  const ref = useRef<HTMLCanvasElement>(null), [ready, setReady] = useState(false);
  useEffect(() => { document.fonts.load('18px Andika', 'aăđ').then(() => setReady(true)); }, []);
  const fig = useMemo(() => figure(src, env), [src, env]);
  useEffect(() => {
    const c = ref.current!, k = Math.min(2, devicePixelRatio || 1); c.width = W * k; c.height = H * k;
    const g = c.getContext('2d')!; g.scale(k, k);
    const p = new Pen(g), [x0, x1, y0, y1] = fig.box, L = fig.axes ? 46 : 16, T = 22, w = W - L - 22, h = H - T - (fig.axes ? 38 : 16); p.clear();
    const at = (q: readonly number[]): [number, number] => [L + ((q[0] - x0) / (x1 - x0)) * w, T + h - ((q[1] - y0) / (y1 - y0)) * h];
    if (fig.axes) p.axes(L, T, w, h, fig.box, fig.xl, fig.yl, [nice(x1 - x0), nice(y1 - y0)]);
    p.clip(L - 8, T - 8, w + 16, h + 16, () => {
      for (const s of fig.shapes) {
        const color = s.color ? COLORS[s.color - 1] : C.chalk, big = 4 * H, pts = s.pts.filter((q) => q.every(Number.isFinite)).map(at).map((q): [number, number] => [q[0], Math.max(-big, Math.min(big, q[1]))]);
        if (!pts.length) continue;
        if (s.kind === 'area') p.path([...pts, pts[0]], color, 1.5, color + '55');
        else if (s.kind === 'line') { // A jump over the whole sheet is an asymptote, not a line.
          let run: [number, number][] = []; for (const q of pts) { if (run.length && Math.abs(q[1] - run.at(-1)![1]) > 1.5 * H) { p.path(run, color, 3); run = []; } run.push(q); } p.path(run, color, 3);
        } else if (s.kind === 'dash') p.line(pts[0], pts[1], color, 2, [7, 6]);
        else if (s.kind === 'vec') p.arrow(pts[0], pts[1], color, 4);
        else if (s.kind === 'dot') pts.forEach((q) => p.dot(q, s.r ?? 7, color));
      }
    });
    for (const s of fig.shapes) if (s.kind === 'text') { const q = at(s.pts[0]); p.text(s.text!, q[0], q[1], s.color ? COLORS[s.color - 1] : C.chalk, 19); }
  }, [fig, ready]);
  return <canvas ref={ref} aria-hidden="true" />;
}

/** Explains one formula: colored pieces, a real story, then the numbers step by step. */
function Explain({ f, note }: { f: Formula; note: Note }) {
  const [env, setEnv] = useState(() => Object.fromEntries(note.sliders.map((s) => [s.name, s.value])));
  const last = note.parts.length + note.steps.length, [at, setAt] = useState(() => (matchMedia('(prefers-reduced-motion: reduce)').matches ? last : 0));
  useEffect(() => { if (at >= last) return; const t = setTimeout(() => setAt(at + 1), at < note.parts.length ? 900 : 1500); return () => clearTimeout(t); }, [at, last]);
  const big = useMemo(() => segments(f.head).map((s) => tex(paint(s, note.parts.slice(0, at).map((p) => p[0]), COLORS))), [f, note, at]);
  const seen = (i: number) => (i < at ? 'in' : undefined);
  return <div className="explain">
    {big.length > 0 && <div className="big">{big.map((h, i) => <span key={i} dangerouslySetInnerHTML={{ __html: h }} />)}</div>}
    <div className="say"><Text>{note.say}</Text></div>
    {note.fig && <Safe><Figure src={note.fig} env={env} /></Safe>}
    <dl>{note.parts.map(([t, words], i) => <div key={i} className={seen(i)} style={{ color: COLORS[i % 6] }}>
      <dt dangerouslySetInnerHTML={{ __html: segments(f.head).length ? tex(t) : t }} /><dd><Text inline>{words}</Text></dd></div>)}</dl>
    {note.steps.length > 0 && <ol>{note.steps.map(([t, words], i) => <li key={i} className={seen(i + note.parts.length)}>
      <span dangerouslySetInnerHTML={{ __html: tex(fill(t, env)) }} /><Text inline>{fill(words, env)}</Text></li>)}</ol>}
    <div className="tools">{note.sliders.map((s) => <label key={s.name}><span dangerouslySetInnerHTML={{ __html: tex(({ mu: '\\mu', sigma: '\\sigma', lam: '\\lambda', th: '\\theta' } as Record<string, string>)[s.name] ?? s.name) }} /> <output>{env[s.name]}</output>
      <input type="range" min={s.lo} max={s.hi} step={s.step} value={env[s.name]} aria-label={s.name} onChange={(e) => { setEnv({ ...env, [s.name]: +e.target.value }); setAt(last); }} /></label>)}
      <button onClick={() => setAt(at < last ? last : 0)}>{at < last ? 'Hiện hết' : 'Xem lại'}</button></div>
  </div>;
}

function Row({ f }: { f: Formula }) {
  const [open, setOpen] = useState(false);
  if (!f.note) return <li><Text>{f.head}</Text></li>;
  return <li className={open ? 'open' : undefined}><button className="ask" aria-expanded={open} onClick={() => setOpen(!open)}><Text inline>{f.head}</Text><span className="more">{open ? 'Đóng' : 'Giải thích'}</span></button>
    {open && <Explain f={f} note={f.note} />}</li>;
}
export const FormulaList = ({ children }: { children: string }) => { const list = useMemo(() => parseFormulas(children), [children]); return <ul className="formulas">{list.map((f, i) => <Row key={i} f={f} />)}</ul>; };

/** Makes the same formula clickable wherever else it appears in the lesson. */
export function FormulaPopup({ source, root }: { source: string; root: React.RefObject<HTMLElement | null> }) {
  const [open, setOpen] = useState<Formula | null>(null), dialog = useRef<HTMLDialogElement>(null);
  const known = useMemo(() => new Map(parseFormulas(source).flatMap((f) => (f.note ? segments(f.head).map((s) => [bare(s), f] as const) : [])).filter(([s]) => s.length > 5)), [source]);
  useEffect(() => {
    const find = () => root.current?.querySelectorAll<HTMLElement>('.text .katex').forEach((k) => {
      if (k.closest('.formulas, dialog, .paper, .board') || k.classList.contains('ask')) return;
      const b = bare(k.querySelector('annotation')?.textContent ?? ''), f = known.get(b) ?? (b.length > 11 ? [...known].find(([s]) => s.length > 11 && (s.includes(b) || b.includes(s)))?.[1] : undefined); if (!f) return;
      k.classList.add('ask'); k.tabIndex = 0; k.role = 'button'; k.title = 'Bấm để xem giải thích';
      k.onclick = () => setOpen(f); k.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(f); } };
    });
    find();
  }, [known]);
  useEffect(() => { if (open) dialog.current?.showModal(); }, [open]);
  return open && <dialog ref={dialog} className="formulas" aria-label="Giải thích công thức" onClose={() => setOpen(null)} onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
    <button className="close" onClick={() => dialog.current?.close()}>Đóng</button><Explain f={open} note={open.note!} /></dialog>;
}

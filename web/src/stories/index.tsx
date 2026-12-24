// Player for the short films: play, pause, go step by step, drag the time bar, or change the numbers and watch again.
import katex from 'katex';
import { useEffect, useMemo, useRef, useState } from 'react';
import { A, Text } from '../ui';
import { H, Pen, W } from './pen.ts';
import { clock, startVals, stepAt, STORIES, total } from './scenes.ts';

export default function StoryBox({ id, config = {}, link }: { id: string; config?: any; link?: boolean }) {
  const s = STORIES[id]; if (!s) throw new Error(`Không có phim ${id}.`);
  const T = total(s), starts = useMemo(() => s.steps.map((_, i) => s.steps.slice(0, i).reduce((a, x) => a + x.d, 0)), [s]);
  const [v, setV] = useState(() => startVals(s, config)), [t, setT] = useState(0), [run, setRun] = useState<number | null>(null), [w, setW] = useState(0), [font, setFont] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null), now = useRef(0); now.current = t;
  const i = stepAt(s, t), k = clock(s, t), step = s.steps[i], math = s.steps.slice(0, i + 1).findLast((x) => x.tex), end = t >= T - 1e-6;
  const formula = useMemo(() => (math?.tex ? katex.renderToString(math.tex(v, k), { throwOnError: false, strict: false, displayMode: true }) : ''), [math, v, math?.tex && math.tex.length > 1 ? t : i]);

  useEffect(() => { const el = canvas.current!, o = new ResizeObserver(([e]) => setW(e.contentRect.width)); o.observe(el); document.fonts?.load('18px Andika').then(() => setFont(true)); return () => o.disconnect(); }, []);
  useEffect(() => {
    if (!w) return; const el = canvas.current!, d = Math.min(3, devicePixelRatio || 1), z = (w * d) / W; if (el.width !== Math.round(w * d)) { el.width = Math.round(w * d); el.height = Math.round(H * z); }
    const x = el.getContext('2d')!; x.setTransform(z, 0, 0, z, 0, 0); const p = new Pen(x); p.clear(); s.draw(p, v, k, t);
  }, [w, t, v, font]);
  // run holds the time to stop at.
  useEffect(() => {
    if (run == null) return; let f = 0, last = performance.now();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setT(run); setRun(null); return; }
    const tick = (n: number) => { const q = Math.min(run, now.current + Math.min(0.3, (n - last) / 1000)); last = n; now.current = q; setT(q); if (q < run) f = requestAnimationFrame(tick); else setRun(null); };
    f = requestAnimationFrame(tick); return () => cancelAnimationFrame(f);
  }, [run]);
  const next = () => { if (end) return; const j = t >= starts[i] + step.d - 1e-3 ? i + 1 : i; setRun(starts[j] + s.steps[j].d - (j === s.steps.length - 1 ? 0 : 1e-3)); };
  const back = () => { setRun(null); setT(t - starts[i] > 0.6 || !i ? starts[i] : starts[i - 1]); };
  const say = typeof step.say === 'function' ? step.say(v) : step.say;
  return <section className="board story" aria-label={`Phim ngắn: ${s.title}`}>
    <div className="top"><h3>{s.title}</h3><span>{s.real}</span></div>
    <div className="screen"><canvas ref={canvas} style={{ aspectRatio: `${W} / ${H}` }} role="img" aria-label={say.replace(/[*$]/g, '')} onClick={() => (run == null ? (end && setT(0), setRun(T)) : setRun(null))} />
      {t === 0 && run == null && <button type="button" className="play" aria-label="Chạy phim" onClick={() => setRun(T)}><svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="M7 4l14 8-14 8z" fill="currentColor" /></svg></button>}</div>
    <div className={math === step ? 'formula' : 'formula old'} dangerouslySetInnerHTML={{ __html: formula }} />
    <p className="say" aria-live="polite"><Text inline>{say}</Text></p>
    <div className="controls">
      <input type="range" className="time" aria-label="Thời gian" min={0} max={T} step={0.05} value={t} onChange={(e) => { setRun(null); setT(+e.target.value); }} style={{ backgroundSize: `${(100 * t) / T}% 100%` }} />
      <div className="buttons">
        <button type="button" onClick={() => { if (run != null) return setRun(null); if (end) { now.current = 0; setT(0); } setRun(T); }}>{run != null ? 'Dừng' : end ? 'Xem lại' : 'Chạy'}</button>
        <button type="button" onClick={back} disabled={t === 0}>Bước trước</button><button type="button" onClick={next} disabled={end}>Bước sau</button>
        {s.seed && <button type="button" onClick={() => setV({ ...v, seed: v.seed + 1 })}>Đổi số</button>}<span className="count">Bước {i + 1} trên {s.steps.length}</span></div>
      {Object.entries(s.choices ?? {}).map(([n, [l, o]]) => <label key={n}><span>{l}</span><select value={v[n]} onChange={(e) => setV({ ...v, [n]: +e.target.value })}>{o.map((x, j) => <option key={x} value={j}>{x}</option>)}</select></label>)}
      {Object.entries(s.params ?? {}).map(([n, [l, lo, hi, st]]) => <label key={n}><span>{l}</span><output>{String(v[n]).replace('.', ',')}</output><input type="range" min={lo} max={hi} step={st} value={v[n]} onChange={(e) => setV({ ...v, [n]: +e.target.value })} /></label>)}
      {link && <p className="more"><A href={`/bai/${s.lesson}`}>Mở bài học</A></p>}
    </div>
  </section>;
}
export const Films = () => <div className="films">{Object.keys(STORIES).map((id) => <StoryBox key={id} id={id} link />)}</div>;

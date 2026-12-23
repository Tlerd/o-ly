import { useState } from 'react';
import { api, type Graded, type Question } from './api';
import { Text } from './ui';

type Shape = Pick<Question, 'kind' | 'stem' | 'options' | 'labels' | 'blanks' | 'unit' | 'level'>;
const LEVEL = ['', 'Cơ bản', 'Vận dụng', 'Thử thách'];

export function Answer({ q, given, onChange, result, name }: { q: Shape; given: string[]; onChange: (g: string[]) => void; result?: Graded; name: string }) {
  if (q.kind === 'mc') return (
    <fieldset className="options" disabled={!!result}><legend className="sr">Chọn một đáp án</legend>
      {q.options!.map((o, i) => (
        <label key={i} className={result ? (i === result.right ? 'right' : given[0] === String(i) ? 'wrong' : '') : ''}>
          <input type="radio" name={name} checked={given[0] === String(i)} onChange={() => onChange([String(i)])} /><Text inline>{o}</Text>
        </label>))}
    </fieldset>);
  return <div className="blanks">{Array.from({ length: q.blanks ?? 1 }, (_, i) => (
    <label key={i}>{q.labels?.[i] ? <Text inline>{q.labels[i] + ' ='}</Text> : <span>Đáp số</span>}
      <input value={given[i] ?? ''} disabled={!!result} inputMode="text" autoComplete="off" spellCheck={false} maxLength={100}
        onChange={(e) => { const g = [...given]; g[i] = e.target.value; for (let k = 0; k < (q.blanks ?? 1); k++) g[k] ??= ''; onChange(g); }} />
      {q.unit && <span>{q.unit}</span>}</label>))}</div>;
}

export function Result({ r, open = true }: { r: Graded; open?: boolean }) {
  return <div className="result">
    <details open={open}><summary>Kiến thức cần</summary><Text>{r.know}</Text></details>
    <details open={open}><summary>Đáp án</summary><p className="answer"><Text inline>{r.answer}</Text></p><Text>{r.solution}</Text></details>
  </div>;
}

export function Practice({ first }: { first: Question }) {
  const [q, setQ] = useState(first), [given, setGiven] = useState<string[]>([]), [r, setR] = useState<Graded>(), [hint, setHint] = useState<string>(), [error, setError] = useState<string>(), [busy, setBusy] = useState(false);
  const act = async (f: () => Promise<void>) => { setBusy(true); setError(undefined); try { await f(); } catch (e: any) { setError(e.message); } setBusy(false); };
  const empty = !given.some((g) => g?.trim());
  return (
    <form className={`question ${r ? (r.correct ? 'ok' : 'no') : ''}`} onSubmit={(e) => { e.preventDefault(); if (!empty && !r) act(async () => setR(await api<Graded>('/check', { id: q.id, seed: q.seed, given }))); }}>
      <span className="level">{LEVEL[q.level]}</span>
      <Text>{q.stem}</Text>
      <Answer q={q} given={given} onChange={setGiven} result={r} name={q.id} />
      {hint && !r && <div className="hint"><Text>{hint}</Text></div>}
      {r && <p className="mark" role="status">{r.correct ? 'Đúng rồi.' : 'Chưa đúng. Xem lại lời giải rồi thử số khác.'}</p>}
      {r && <Result r={r} />}
      {error && <p className="notice" role="alert">{error}</p>}
      <div className="row">
        {!r && <button className="main" disabled={busy || empty}>Chấm bài</button>}
        {!r && !hint && <button type="button" disabled={busy} onClick={() => act(async () => setHint((await api<{ know: string }>(`/hint?id=${encodeURIComponent(q.id)}&seed=${q.seed}`)).know))}>Xem kiến thức cần</button>}
        {r && <button type="button" className="main" disabled={busy} onClick={() => act(async () => { setQ(await api<Question>(`/question?id=${encodeURIComponent(q.id)}`)); setGiven([]); setR(undefined); setHint(undefined); })}>Làm lại câu này</button>}
      </div>
    </form>);
}

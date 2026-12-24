import { lazy, Suspense, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/andika/400.css';
import '@fontsource/andika/700.css';
import '@fontsource/andika/400-italic.css';
import '@fontsource-variable/bricolage-grotesque';
import 'katex/dist/katex.min.css';
import './style.css';
import { api, type Course, type Dashboard, type Lesson, type LessonRef, type Question, type Test } from './api';
import { Answer, Practice, Result } from './Quiz';
import { A, Body, go, Status, Text, useApi, usePath, useTitle } from './ui';
import { FormulaList, FormulaPopup } from './formulas';

const lessonsOf = (c: Course) => c.chapters.flatMap((h) => h.lessons);
const score = (x: number | null) => (x == null ? null : String(x).replace('.', ','));
const Mark = ({ l }: { l: LessonRef }) => (l.best != null ? <b className="grade" title="Điểm cao nhất">{score(l.best)}</b> : l.readAt ? <span className="read">đã đọc</span> : null);

function Home({ courses }: { courses: Course[] }) {
  useTitle();
  const { data: d } = useApi<Dashboard>('/dashboard');
  return <>
    <section className="hero"><Body>{'@sim hero'}</Body></section>
    <div className="page">
      {d && (d.last || d.due.length > 0) && <section className="today">
        {d.last && <p>Bài gần nhất: <A href={`/bai/${d.last.id}`}>{d.last.title}</A></p>}
        {d.due.length > 0 && <p>Đến hạn ôn: {d.due.slice(0, 4).map((l, i) => <span key={l.id}>{i > 0 && ', '}<A href={`/bai/${l.id}`}>{l.title}</A></span>)}</p>}
      </section>}
      <h2>Chọn một quyển vở</h2>
      <div className="books">{courses.map((c) => { const ls = lessonsOf(c), done = ls.filter((l) => l.readAt || l.best != null).length; return (
        <A key={c.id} href={`/mon/${c.id}`} className={`book ${c.id}`}><div className="label"><h3>{c.title}</h3><p>{c.chapters.length} chương, {ls.length} bài</p><p>{done ? `Đã học ${done} bài` : 'Chưa học bài nào'}</p></div></A>); })}</div>
      <section className="how"><h2>Mỗi bài học theo một nhịp</h2>
        <p>Đọc một hình dung đời thường. Kéo thử mô phỏng trên bảng xanh. Nghe giảng, xem công thức và bài giải mẫu. Rồi làm bài: đề đổi số mỗi lần, nên luyện bao nhiêu lượt cũng được.</p>
        <p>Bài kiểm tra luôn có hai phần: kiến thức cần cho bài, và đáp án có lời giải. Phần đáp án mở ra sau khi nộp.</p></section>
    </div></>;
}

function CoursePage({ c }: { c: Course }) {
  useTitle(c.title);
  return <div className="page">
    <h1>{c.title}</h1><p className="source">Theo {c.source.replace(/^Theo /, '')}</p>
    <TestMaker scope={c.id} label={`Kiểm tra cả môn ${c.title}`} count={15} />
    {c.chapters.map((h) => <section key={h.no} className="chapter" id={`c${h.no}`}>
      <h2><span>Chương {h.no}</span> {h.title}</h2>
      <ol>{h.lessons.map((l) => <li key={l.id}>{l.ready ? <A href={`/bai/${l.id}`}>{l.title}</A> : <span className="soon">{l.title} (đang soạn)</span>}<span className="dots" />{l.ready ? <Mark l={l} /> : null}</li>)}</ol>
      {h.lessons.some((l) => l.ready) && <TestMaker scope={`${c.id}:${h.no}`} label="Kiểm tra chương này" count={10} />}
    </section>)}
  </div>;
}

function TestMaker({ scope, label, count }: { scope: string; label: string; count: number }) {
  const [n, setN] = useState(count), [error, setError] = useState<string>(), [busy, setBusy] = useState(false);
  const start = async () => { setBusy(true); setError(undefined); try { go(`/kiem-tra/${(await api<{ id: number }>('/tests', { scope, count: n })).id}`); } catch (e: any) { setError(e.message); setBusy(false); } };
  return <div className="maker"><button disabled={busy} onClick={start}>{label}</button>
    <label>Số câu <select value={n} onChange={(e) => setN(+e.target.value)}>{[...new Set([5, 10, 15, 20, 30, count])].sort((a, b) => a - b).map((x) => <option key={x}>{x}</option>)}</select></label>
    {error && <p className="notice" role="alert">{error}</p>}</div>;
}

const slug = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/gi, 'd').toLowerCase().replace(/\W+/g, '-');
function LessonPage({ id, course, refresh }: { id: string; course?: Course; refresh: () => void }) {
  const { data: l, error, reload } = useApi<Lesson>(`/lessons/${id}`), { data: qs, error: qe, reload: again } = useApi<Question[]>(`/lessons/${id}/practice`);
  const [read, setRead] = useState(false), page = useRef<HTMLElement>(null);
  useTitle(l?.title);
  useEffect(() => setRead(!!l?.progress?.readAt), [l]);
  if (!l) return <div className="page"><Status error={error} retry={reload} /></div>;
  const chapter = course?.chapters.find((h) => h.no === l.chapter);
  return <div className="lesson">
    <nav className="toc" aria-label="Mục lục bài">
      {course && <p><A href={`/mon/${course.id}#c${l.chapter}`}>{course.title}</A></p>}
      {chapter && <details><summary>Chương {l.chapter}. {chapter.title}</summary><ul>{chapter.lessons.map((x) => <li key={x.id}>{x.id === l.id ? <b>{x.title}</b> : x.ready ? <A href={`/bai/${x.id}`}>{x.title}</A> : <span className="soon">{x.title}</span>}</li>)}</ul></details>}
      <ul className="here">{[...l.parts.map((p) => p.title), 'Bài tập'].map((t) => <li key={t}><a href={'#' + slug(t)}>{t}</a></li>)}</ul>
    </nav>
    <article ref={page}>
      <h1>{l.title}</h1><p className="source">Khoảng {l.minutes} phút. Ứng với mục {l.sections}.</p>
      {l.parts.map((p) => <section key={p.title} id={slug(p.title)} className={'part ' + slug(p.title)}><h2>{p.title}</h2>{p.title === 'Công thức' ? <><p className="tip">Bấm vào một công thức để xem giải thích.</p><FormulaList>{p.body}</FormulaList></> : <Body>{p.body}</Body>}</section>)}
      <FormulaPopup key={l.id} source={l.parts.find((p) => p.title === 'Công thức')?.body ?? ''} root={page} />
      <div className="row"><button className="main" disabled={read} onClick={async () => { await api(`/lessons/${id}/read`, {}); setRead(true); refresh(); }}>{read ? 'Đã đọc xong bài' : 'Đánh dấu đã đọc'}</button></div>
      <section className="paper" id="bai-tap"><h2>Bài tập</h2><p>Nhập số, phân số hoặc biểu thức: 3/4, 0.75, 2pi, sqrt(2), e^2, ln(3). Số lẻ được lệch tối đa 1%.</p>
        {qs ? qs.map((q) => <Practice key={q.id + q.seed} first={q} />) : <Status error={qe} retry={again} />}
        <TestMaker scope={l.id} label="Kiểm tra bài này" count={5} /></section>
      <nav className="pager" aria-label="Bài trước và sau">{l.prev ? <A href={`/bai/${l.prev.id}`}>Bài trước: {l.prev.title}</A> : <span />}{l.next && <A href={`/bai/${l.next.id}`}>Bài sau: {l.next.title}</A>}</nav>
    </article></div>;
}

function Clock({ t, skew }: { t: Test; skew: number }) {
  const [now, tick] = useState(Date.now());
  useEffect(() => { const i = setInterval(() => tick(Date.now()), 1000); return () => clearInterval(i); }, []);
  const left = Math.round((t.createdAt + t.minutes * 60000 - now - skew) / 1000), a = Math.abs(left);
  return <p className={`clock ${left < 0 ? 'late' : ''}`} role="timer">{left < 0 ? 'Quá giờ ' : 'Còn '}{Math.floor(a / 60)}:{String(a % 60).padStart(2, '0')}</p>;
}
function TestPage({ id, refresh }: { id: string; refresh: () => void }) {
  const { data: t, error, reload, set } = useApi<Test>(`/tests/${id}`), key = `oly-test-${id}`;
  const [answers, setAnswers] = useState<Record<string, string[]>>(() => { try { return JSON.parse(localStorage.getItem(key) ?? '{}'); } catch { return {}; } });
  const [tab, setTab] = useState<'de' | 'kien-thuc' | 'dap-an'>('kien-thuc'), [err, setErr] = useState<string>(), [sure, setSure] = useState(false);
  const skew = useMemo(() => (t ? t.now - Date.now() : 0), [t]);
  useTitle(t && `Kiểm tra: ${t.title}`);
  useEffect(() => { try { if (t && !t.submittedAt) localStorage.setItem(key, JSON.stringify(answers)); } catch {} }, [answers, t]);
  useEffect(() => { if (t?.submittedAt) setTab('dap-an'); }, [t?.submittedAt]);
  if (!t) return <div className="page"><Status error={error} retry={reload} /></div>;
  const done = t.submittedAt != null, blank = t.questions.filter((q) => !answers[q.id]?.some((s) => s?.trim())).length;
  const submit = async () => {
    if (blank && !sure) return setSure(true);
    try { set(await api<Test>(`/tests/${id}/submit`, { answers })); try { localStorage.removeItem(key); } catch {} refresh(); scrollTo(0, 0); } catch (e: any) { setErr(e.message); }
  };
  const know = [...Map.groupBy(t.questions, (q) => q.lesson).values()];
  const Tab = ({ v, children, off }: { v: typeof tab; children: ReactNode; off?: boolean }) => <button role="tab" aria-selected={tab === v} disabled={off} onClick={() => setTab(v)}>{children}</button>;
  return <div className="page test">
    <h1>Kiểm tra: {t.title}</h1>
    {done ? <p className="score"><b className="grade">{score(t.score)}</b><span>{t.questions.filter((q) => q.result!.correct).length} trên {t.questions.length} câu đúng. Bài sẽ hiện lại ở mục đến hạn ôn.</span></p> : <Clock t={t} skew={skew} />}
    <div className="tabs" role="tablist"><Tab v="kien-thuc">Phần 1. Kiến thức cần</Tab>{!done && <Tab v="de">Làm bài</Tab>}<Tab v="dap-an" off={!done}>Phần 2. Đáp án{done ? '' : ' (mở sau khi nộp)'}</Tab></div>
    {tab === 'kien-thuc' && <section className="know">{know.map((qs) => <div key={qs[0].lesson}><h2><A href={`/bai/${qs[0].lesson}`}>{qs[0].lessonTitle}</A></h2><ul>{[...new Set(qs.map((q) => q.know))].map((k) => <li key={k}><Text>{k}</Text></li>)}</ul></div>)}{!done && <button className="main" onClick={() => { setTab('de'); scrollTo(0, 0); }}>Vào làm bài</button>}</section>}
    {tab !== 'kien-thuc' && <section className="paper"><ol className="sheet">{t.questions.map((q) => <li key={q.id} className={`question ${q.result ? (q.result.correct ? 'ok' : 'no') : ''}`}>
      <Text>{q.stem}</Text><Answer q={q} name={'t' + q.id} given={done ? q.given : answers[q.id] ?? []} result={q.result} onChange={(g) => { setSure(false); setAnswers((a) => ({ ...a, [q.id]: g })); }} />
      {q.result && <><p className="mark">{q.result.correct ? 'Đúng.' : q.given.some((g) => g) ? 'Sai.' : 'Bỏ trống.'}</p><Result r={q.result} open={!q.result.correct} /></>}</li>)}</ol>
      {!done && <div className="row"><button className="main" onClick={submit}>{sure ? 'Vẫn nộp bài' : 'Nộp bài'}</button>{sure && <p className="notice">Còn {blank} câu bỏ trống.</p>}{err && <p className="notice" role="alert">{err}</p>}</div>}
      {done && <TestMaker scope={t.scope} label="Làm đề khác cùng phần" count={t.questions.length} />}</section>}
  </div>;
}

function Mine({ name, setName }: { name: string | null; setName: (n: string | null) => void }) {
  useTitle('Sổ của tôi');
  const { data: d, error, reload } = useApi<Dashboard>('/dashboard');
  const [mode, setMode] = useState<'register' | 'login'>('register'), [err, setErr] = useState<string>();
  const send = async (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); setErr(undefined); try { setName((await api<{ name: string }>('/' + mode, Object.fromEntries(new FormData(e.currentTarget)))).name); reload(); } catch (x: any) { setErr(x.message); } };
  const max = Math.max(1, ...(d?.days.map((x) => x.total) ?? []));
  return <div className="page"><h1>Sổ của tôi</h1>
    {name ? <p>Đang ghi vào sổ của <b>{name}</b>. <button onClick={async () => { await api('/logout', {}); setName(null); reload(); }}>Đăng xuất</button></p> :
      <form className="account" onSubmit={send}><p>{mode === 'register' ? 'Tiến độ đang lưu theo trình duyệt này. Đặt tên và mật khẩu để mở lại sổ ở nơi khác.' : 'Đăng nhập sẽ mở sổ đã lưu theo tên của bạn.'}</p>
        <label>Tên <input name="name" required minLength={2} maxLength={30} autoComplete="username" /></label>
        <label>Mật khẩu <input name="password" type="password" required minLength={8} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></label>
        {err && <p className="notice" role="alert">{err}</p>}
        <div className="row"><button className="main">{mode === 'register' ? 'Lưu sổ' : 'Đăng nhập'}</button><button type="button" onClick={() => { setErr(undefined); setMode(mode === 'register' ? 'login' : 'register'); }}>{mode === 'register' ? 'Tôi đã có sổ' : 'Tạo sổ mới'}</button></div></form>}
    {!d ? <Status error={error} retry={reload} /> : <>
      <h2>Đến hạn ôn</h2>{d.due.length ? <ul>{d.due.map((l) => <li key={l.id}><A href={`/bai/${l.id}`}>{l.title}</A></li>)}</ul> : <p>Chưa có bài nào đến hạn. Sau mỗi bài kiểm tra, lịch ôn tự đặt lại: 1, 3, 7, 14 rồi 30 ngày.</p>}
      {d.weak.length > 0 && <><h2>Nên luyện thêm</h2><ul>{d.weak.map((l) => <li key={l.id}><A href={`/bai/${l.id}`}>{l.title}</A>: đúng {l.correct} trên {l.total} câu</li>)}</ul></>}
      {d.days.length > 0 && <><h2>Số câu đã làm, 60 ngày qua</h2><div className="days">{d.days.map((x) => <div key={x.day} title={`${x.day}: đúng ${x.correct}/${x.total}`}><i style={{ height: `${(100 * x.total) / max}%` }}><i style={{ height: `${(100 * x.correct) / x.total}%` }} /></i><small>{x.day.slice(8)}/{x.day.slice(5, 7)}</small></div>)}</div><p className="source">Phần đậm là câu đúng.</p></>}
      <h2>Bài kiểm tra</h2>{d.tests.length ? <table><thead><tr><th>Bài</th><th>Ngày</th><th>Điểm</th></tr></thead><tbody>{d.tests.map((t) => <tr key={t.id}><td><A href={`/kiem-tra/${t.id}`}>{t.title}</A></td><td>{new Date(t.createdAt).toLocaleDateString('vi-VN')}</td><td>{t.submittedAt ? <b className="grade">{score(t.score)}</b> : 'đang làm'}</td></tr>)}</tbody></table> : <p>Chưa làm bài nào. Mở một bài học rồi bấm "Kiểm tra bài này".</p>}</>}
  </div>;
}

const Gallery = lazy(() => import('./sims/index').then((m) => ({ default: m.Gallery })));
function Board() {
  useTitle('Bảng thử');
  return <div className="page board-page"><h1>Bảng thử</h1><p>Mọi mô phỏng của Ô Ly ở một chỗ. Bạn có thể gõ công thức của mình vào các ô nhập.</p><Suspense fallback={<Status />}><Gallery /></Suspense></div>;
}

const Films = lazy(() => import('./stories/index').then((m) => ({ default: m.Films })));
function FilmPage() {
  useTitle('Phim ngắn');
  return <div className="page board-page"><h1>Phim ngắn</h1><p>Mỗi phim kể một ý bằng một chuyện thật, dài khoảng 20 giây. Bạn dừng được ở từng bước, đổi số rồi xem lại.</p><Suspense fallback={<Status />}><Films /></Suspense></div>;
}

function Search() {
  const [q, setQ] = useState(''), [hits, setHits] = useState<{ id: string; title: string }[]>([]);
  useEffect(() => { if (!q.trim()) return setHits([]); let live = true; const t = setTimeout(() => api<typeof hits>(`/search?q=${encodeURIComponent(q)}`).then((h) => live && setHits(h), () => {}), 150); return () => { live = false; clearTimeout(t); }; }, [q]);
  return <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); if (hits[0]) { go(`/bai/${hits[0].id}`); setQ(''); } }}>
    <input type="search" aria-label="Tìm bài học" placeholder="Tìm bài học" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && setQ('')} />
    {q.trim() && <ul>{hits.length ? hits.map((h) => <li key={h.id}><A href={`/bai/${h.id}`} onClick={() => setQ('')}>{h.title}</A></li>) : <li>Không thấy bài nào khớp.</li>}</ul>}</form>;
}

function App() {
  const url = new URL(usePath(), location.origin), [, a, b, c] = url.pathname.split('/');
  const { data: courses, error, reload } = useApi<Course[]>('/courses'), { data: me, set } = useApi<{ name: string | null }>(courses ? '/me' : null);
  useEffect(() => { if (location.hash && courses) document.getElementById(location.hash.slice(1))?.scrollIntoView(); }, [courses, a, b]);
  const find = (id: string) => courses?.find((x) => x.id === id);
  let page: ReactNode;
  if (!courses) page = <div className="page"><Status error={error} retry={reload} /></div>;
  else if (!a) page = <Home courses={courses} />;
  else if (a === 'mon' && find(b)) page = <CoursePage c={find(b)!} />;
  else if (a === 'bai' && c) page = <LessonPage key={`${b}/${c}`} id={`${b}/${c}`} course={find(b)} refresh={reload} />;
  else if (a === 'kiem-tra' && b) page = <TestPage key={b} id={b} refresh={reload} />;
  else if (a === 'phim') page = <FilmPage />;
  else if (a === 'bang') page = <Board />;
  else if (a === 'so') page = <Mine name={me?.name ?? null} setName={(name) => { set({ name }); reload(); }} />;
  else page = <div className="page"><h1>Không có trang này</h1><p><A href="/">Về trang đầu</A> để chọn môn học.</p></div>;
  return <><header><A href="/" className="logo">Ô Ly</A><nav aria-label="Chính">{courses?.map((x) => <A key={x.id} href={`/mon/${x.id}`} aria-current={b === x.id ? 'page' : undefined}>{x.title}</A>)}<A href="/phim" aria-current={a === 'phim' ? 'page' : undefined}>Phim ngắn</A><A href="/bang" aria-current={a === 'bang' ? 'page' : undefined}>Bảng thử</A><A href="/so" aria-current={a === 'so' ? 'page' : undefined}>{me?.name ?? 'Sổ của tôi'}</A></nav><Search /></header>
    <main>{page}</main><footer>Nội dung tự soạn, theo trình tự chủ đề của OpenStax Calculus 1 và 2, Nicholson (Linear Algebra with Applications), Montgomery và Runger.</footer></>;
}
createRoot(document.getElementById('root')!).render(<App />);

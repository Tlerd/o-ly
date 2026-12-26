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
    {d && (d.last || d.due.length > 0) && <section className="today">
      {d.last && <p><A className="btn main" href={`/bai/${d.last.id}`}>Học tiếp: {d.last.title}</A></p>}
      {d.due.length > 0 && <p>Đến hạn ôn: {d.due.slice(0, 4).map((l, i) => <span key={l.id}>{i > 0 && ', '}<A href={`/bai/${l.id}`}>{l.title}</A></span>)}</p>}
    </section>}
    <section className="hero"><Body>{'@sim hero'}</Body></section>
    <div className="page">
      <h2 id="mon">Chọn môn học</h2>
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
    <div className="chapters">{c.chapters.map((h) => <section key={h.no} className="chapter" id={`c${h.no}`}>
      <h2><span>Chương {h.no}</span> {h.title}</h2>
      <ol>{h.lessons.map((l) => <li key={l.id}>{l.ready ? <A href={`/bai/${l.id}`}>{l.title}</A> : <span className="soon">{l.title} (đang soạn)</span>}<span className="dots" />{l.ready ? <Mark l={l} /> : null}</li>)}</ol>
      {h.lessons.some((l) => l.ready) && <TestMaker scope={`${c.id}:${h.no}`} label="Kiểm tra chương này" count={10} />}
    </section>)}</div>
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
    <div className="tabs" role="tablist"><Tab v="kien-thuc">1. Kiến thức</Tab>{!done && <Tab v="de">Làm bài</Tab>}<Tab v="dap-an" off={!done}>2. Đáp án</Tab></div>
    {tab === 'kien-thuc' && <section className="know">{know.map((qs) => <div key={qs[0].lesson}><h2><A href={`/bai/${qs[0].lesson}`}>{qs[0].lessonTitle}</A></h2><ul>{[...new Set(qs.map((q) => q.know))].map((k) => <li key={k}><Text>{k}</Text></li>)}</ul></div>)}{!done && <button className="main" onClick={() => { setTab('de'); scrollTo(0, 0); }}>Vào làm bài</button>}{!done && <p className="source">Phần đáp án mở ra sau khi bạn nộp bài.</p>}</section>}
    {tab !== 'kien-thuc' && <section className="paper"><ol className="sheet">{t.questions.map((q) => <li key={q.id} className={`question ${q.result ? (q.result.correct ? 'ok' : 'no') : ''}`}>
      <Text>{q.stem}</Text><Answer q={q} name={'t' + q.id} given={done ? q.given : answers[q.id] ?? []} result={q.result} onChange={(g) => { setSure(false); setAnswers((a) => ({ ...a, [q.id]: g })); }} />
      {q.result && <><p className="mark">{q.result.correct ? 'Đúng.' : q.given.some((g) => g) ? 'Sai.' : 'Bỏ trống.'}</p><Result r={q.result} open={!q.result.correct} /></>}</li>)}</ol>
      {!done && <div className="row"><button className="main" onClick={submit}>{sure ? 'Vẫn nộp bài' : 'Nộp bài'}</button>{sure && <p className="notice">Còn {blank} câu bỏ trống.</p>}{err && <p className="notice" role="alert">{err}</p>}</div>}
      {done && <TestMaker scope={t.scope} label="Làm đề khác cùng phần" count={t.questions.length} />}</section>}
  </div>;
}

function Account({ hasWork, onDone }: { hasWork: boolean; onDone: (name: string) => void }) {
  const [mode, setMode] = useState<'register' | 'login'>('register'), [err, setErr] = useState<string>(), [busy, setBusy] = useState(false), [plain, setPlain] = useState(false);
  const isNew = mode === 'register';
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setErr(undefined); setBusy(true);
    try { onDone((await api<{ name: string }>('/' + mode, Object.fromEntries(new FormData(e.currentTarget)))).name); } catch (x: any) { setErr(x.message); setBusy(false); }
  };
  const pick = (m: typeof mode) => { setMode(m); setErr(undefined); };
  return <section className="account" id="tai-khoan">
    <h2>Tài khoản (không bắt buộc)</h2>
    <p>Bạn học được ngay mà không cần tài khoản. Muốn điện thoại và máy tính có chung lịch sử thi thì đăng nhập cùng một tài khoản trên cả hai.</p>
    <div className="switch" role="group" aria-label="Chọn việc cần làm"><button type="button" aria-pressed={isNew} onClick={() => pick('register')}>Tạo tài khoản</button><button type="button" aria-pressed={!isNew} onClick={() => pick('login')}>Đăng nhập</button></div>
    <form onSubmit={send}>
      <label htmlFor="acc-name">Tên đăng nhập</label>
      <input id="acc-name" name="name" required minLength={2} maxLength={30} autoComplete="username" autoCapitalize="none" autoCorrect="off" spellCheck={false} aria-describedby={isNew ? 'acc-name-tip' : undefined} />
      {isNew && <small id="acc-name-tip">Bạn tự đặt, từ 2 đến 30 ký tự. Ví dụ: minh.anh</small>}
      <label htmlFor="acc-pass">Mật khẩu</label>
      <div className="secret"><input id="acc-pass" name="password" type={plain ? 'text' : 'password'} required minLength={8} maxLength={200} autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete={isNew ? 'new-password' : 'current-password'} aria-describedby={isNew ? 'acc-pass-tip' : undefined} /><button type="button" aria-pressed={plain} onClick={() => setPlain(!plain)}>{plain ? 'Ẩn' : 'Hiện'}</button></div>
      {isNew && <small id="acc-pass-tip">Bạn tự đặt, ít nhất 8 ký tự. Hãy ghi lại, vì chưa có cách lấy lại mật khẩu đã quên.</small>}
      {!isNew && hasWork && <p className="warn">Bài đã học và đã thi trên máy này sẽ được gộp vào tài khoản.</p>}
      {err && <p className="notice" role="alert">{err}</p>}
      <button className="main" disabled={busy}>{busy ? 'Đang gửi…' : isNew ? 'Tạo tài khoản' : 'Đăng nhập'}</button>
    </form></section>;
}

function Mine({ name, setName, courses, refresh }: { name: string | null; setName: (n: string | null) => void; courses: Course[]; refresh: () => void }) {
  useTitle('Của tôi');
  const { data: d, error, reload } = useApi<Dashboard>('/dashboard');
  // Another device may have added work: load again when this page opens and when the reader comes back to it.
  useEffect(() => {
    refresh();
    const back = () => { if (!document.hidden) { reload(); refresh(); } };
    document.addEventListener('visibilitychange', back);
    return () => document.removeEventListener('visibilitychange', back);
  }, []);
  const max = Math.max(1, ...(d?.days.map((x) => x.total) ?? []));
  const books = courses.map((c) => { const ls = lessonsOf(c); return { c, all: ls.length, done: ls.filter((l) => l.readAt || l.best != null).length }; });
  const hasWork = !!d && (d.tests.length > 0 || d.days.length > 0 || books.some((b) => b.done > 0));
  return <div className="page mine"><h1>{name ? `Chào ${name}` : 'Tiến độ của tôi'}</h1>
    {!d ? <Status error={error} retry={reload} /> : <div className="cols"><div>
      {!hasWork && <div className="empty"><p>Bạn chưa học bài nào. Đọc xong một bài hoặc làm một bài kiểm tra thì kết quả hiện ở đây.</p><A className="btn main" href="/#mon">Chọn môn học</A></div>}
      {hasWork && !name && <p className="saved">Tiến độ đang lưu trong trình duyệt này. <a href="#tai-khoan">Lưu vào tài khoản</a></p>}
      {hasWork && <>
        {d.last && <p><A className="btn main" href={`/bai/${d.last.id}`}>Học tiếp: {d.last.title}</A></p>}
        <ul className="books-done">{books.map(({ c, all, done }) => <li key={c.id}><A href={`/mon/${c.id}`}>{c.title}</A><span>{done} trên {all} bài</span><progress aria-label={c.title} max={all} value={done} /></li>)}</ul>
        <h2>Đến hạn ôn</h2>{d.due.length ? <ul className="rows">{d.due.map((l) => <li key={l.id}><A href={`/bai/${l.id}`}>{l.title}</A></li>)}</ul> : <p>Hôm nay không có bài nào cần ôn. Sau mỗi bài kiểm tra, web hẹn bạn ôn lại sau 1, 3, 7, 14 rồi 30 ngày.</p>}
        {d.weak.length > 0 && <><h2>Nên luyện thêm</h2><ul className="rows">{d.weak.map((l) => <li key={l.id}><A href={`/bai/${l.id}`}>{l.title}</A><span>đúng {l.correct} trên {l.total} câu</span></li>)}</ul></>}
        {d.tests.length > 0 && <><h2>Bài kiểm tra đã làm</h2><ul className="rows">{d.tests.map((t) => <li key={t.id}><A href={`/kiem-tra/${t.id}`}>{t.title}</A><span>{new Date(t.createdAt).toLocaleDateString('vi-VN')}</span>{t.submittedAt ? <b className="grade">{score(t.score)}</b> : <span>đang làm</span>}</li>)}</ul></>}
        {d.days.length > 0 && <><h2>Số câu đã làm, 60 ngày qua</h2><div className="days">{d.days.map((x) => <div key={x.day} title={`${x.day}: đúng ${x.correct}/${x.total}`}><i style={{ height: `${(100 * x.total) / max}%` }}><i style={{ height: `${(100 * x.correct) / x.total}%` }} /></i><small>{x.day.slice(8)}/{x.day.slice(5, 7)}</small></div>)}</div><p className="source">Phần đậm là câu đúng.</p></>}
      </>}</div>
      {name ? <section className="account"><h2>Tài khoản</h2><p>Bạn đang đăng nhập bằng tên <b>{name}</b>. Tiến độ được lưu vào tài khoản này.</p><button onClick={async () => { await api('/logout', {}); setName(null); reload(); }}>Đăng xuất</button></section>
        : <Account hasWork={hasWork} onDone={(n) => { setName(n); reload(); scrollTo(0, 0); }} />}</div>}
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
  useEffect(() => { if (location.hash && courses) document.getElementById(location.hash.slice(1))?.scrollIntoView(); }, [courses, a, b, c]);
  const find = (id: string) => courses?.find((x) => x.id === id);
  let page: ReactNode;
  if (!courses) page = <div className="page"><Status error={error} retry={reload} /></div>;
  else if (!a) page = <Home courses={courses} />;
  else if (a === 'mon' && find(b)) page = <CoursePage c={find(b)!} />;
  else if (a === 'bai' && c) page = <LessonPage key={`${b}/${c}`} id={`${b}/${c}`} course={find(b)} refresh={reload} />;
  else if (a === 'kiem-tra' && b) page = <TestPage key={b} id={b} refresh={reload} />;
  else if (a === 'phim') page = <FilmPage />;
  else if (a === 'bang') page = <Board />;
  else if (a === 'so') page = <Mine courses={courses} refresh={reload} name={me?.name ?? null} setName={(name) => { set({ name }); reload(); }} />;
  else page = <div className="page"><h1>Không có trang này</h1><p><A href="/">Về trang đầu</A> để chọn môn học.</p></div>;
  const at = (on: boolean) => (on ? 'page' as const : undefined);
  const tabs: [string, string, boolean, string][] = [
    ['/', 'Môn học', !a || ['mon', 'bai', 'kiem-tra'].includes(a), 'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z'],
    ['/phim', 'Phim ngắn', a === 'phim', 'M3 5h18v14H3zM10 9v6l5-3z'],
    ['/bang', 'Bảng thử', a === 'bang', 'M4 7h9M17 7h3M15 5v4M4 12h3M11 12h9M9 10v4M4 17h11M19 17h1M17 15v4'],
    ['/so', 'Của tôi', a === 'so', 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6'],
  ];
  return <><header><A href="/" className="logo">Ô Ly</A><nav aria-label="Chính">{courses?.map((x) => <A key={x.id} href={`/mon/${x.id}`} aria-current={at(b === x.id)}>{x.title}</A>)}{tabs.slice(1).map(([to, t, on]) => <A key={to} href={to} aria-current={at(on)}>{t}</A>)}</nav><Search /></header>
    <nav className="bar" aria-label="Chính, trên điện thoại">{tabs.map(([to, t, on, icon]) => <A key={to} href={to} aria-current={at(on)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>{t}</A>)}</nav>
    <main>{page}</main><footer>Nội dung tự soạn, theo trình tự chủ đề của OpenStax Calculus 1 và 2, Nicholson (Linear Algebra with Applications), Montgomery và Runger.</footer></>;
}
createRoot(document.getElementById('root')!).render(<App />);

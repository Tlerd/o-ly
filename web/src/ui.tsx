import { Component, lazy, Suspense, useEffect, useMemo, useState, useSyncExternalStore, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { Marked } from 'marked';
import markedKatex from 'marked-katex-extension';
import { api } from './api';

const md = new Marked(markedKatex({ throwOnError: false, nonStandard: true }), { gfm: true });
const Sim = lazy(() => import('./sims/index')), Story = lazy(() => import('./stories/index'));

export function Text({ children, inline }: { children: string; inline?: boolean }) {
  const html = useMemo(() => (inline ? md.parseInline(children) : md.parse(children)) as string, [children, inline]);
  return inline ? <span className="text" dangerouslySetInnerHTML={{ __html: html }} /> : <div className="text" dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Lesson body: Markdown with @sim, @story and @video lines. */
export function Body({ children }: { children: string }) {
  return <>{children.split(/^(@(?:sim|video|story) .+)$/m).map((s, i) => {
    const m = s.match(/^@(sim|video|story) (\S+) ?(.*)$/);
    if (!m) return s.trim() ? <Text key={i}>{s}</Text> : null;
    if (m[1] === 'video') return <video key={i} className="board video" src={`/video/${m[2]}.webm`} controls loop muted playsInline preload="metadata" />;
    const Board = m[1] === 'story' ? Story : Sim;
    return <Safe key={i}><Suspense fallback={<div className="board loading">Đang lau bảng…</div>}><Board id={m[2]} config={m[3] ? JSON.parse(m[3]) : {}} /></Suspense></Safe>;
  })}</>;
}

export class Safe extends Component<{ children: ReactNode }, { error?: Error }> {
  state: { error?: Error } = {};
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() { return this.state.error ? <p className="notice" role="alert">Phần này không chạy được: {this.state.error.message}</p> : this.props.children; }
}

const listeners = new Set<() => void>();
export const go = (to: string, replace = false) => { history[replace ? 'replaceState' : 'pushState'](null, '', to); listeners.forEach((f) => f()); scrollTo(0, 0); };
addEventListener('popstate', () => listeners.forEach((f) => f()));
export const usePath = () => useSyncExternalStore((f) => { listeners.add(f); return () => listeners.delete(f); }, () => location.pathname + location.search);
export const A = ({ href, ...p }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) =>
  <a href={href} {...p} onClick={(e) => { p.onClick?.(e); if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; e.preventDefault(); go(href); }} />;

export function useApi<T>(path: string | null) {
  const [s, set] = useState<{ path?: string | null; data?: T; error?: string }>({}), [n, again] = useState(0);
  useEffect(() => {
    if (!path) return;
    let live = true;
    api<T>(path).then((data) => live && set({ path, data }), (e) => live && set((p) => (p.path === path && p.data ? p : { path, error: e.message })));
    return () => { live = false; };
  }, [path, n]);
  return { ...(s.path === path ? s : {}), reload: () => again((x) => x + 1), set: (data: T) => set({ path, data }) } as { data?: T; error?: string; reload: () => void; set: (d: T) => void };
}
export const Status = ({ error, retry }: { error?: string; retry?: () => void }) =>
  error ? <div className="notice" role="alert"><p>{error}</p>{retry && <button onClick={retry}>Tải lại</button>}</div> : <p className="wait" role="status">Đang mở vở…</p>;
export const useTitle = (t?: string) => useEffect(() => { document.title = t ? `${t} | Ô Ly` : 'Ô Ly'; }, [t]);

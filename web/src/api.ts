export interface LessonRef { id: string; title: string; sections: string; minutes: number; ready: number; readAt: number | null; best: number | null; dueAt: number | null }
export interface Chapter { no: number; title: string; lessons: LessonRef[] }
export interface Course { id: string; title: string; source: string; chapters: Chapter[] }
export interface Lesson { id: string; course: string; chapter: number; title: string; sections: string; minutes: number; parts: { title: string; body: string }[]; prev: { id: string; title: string } | null; next: { id: string; title: string } | null; progress: { readAt: number | null; best: number | null } | null }
export interface Question { id: string; seed: number; kind: 'num' | 'mc'; level: number; stem: string; options?: string[]; labels?: string[]; blanks?: number; unit?: string }
export interface Graded { correct: boolean; know: string; solution: string; answer: string; right?: number }
export interface TestQuestion extends Omit<Question, 'id' | 'seed'> { id: number; lesson: string; lessonTitle: string; know: string; given: string[]; result?: Graded }
export interface Test { id: number; title: string; scope: string; minutes: number; createdAt: number; submittedAt: number | null; score: number | null; now: number; questions: TestQuestion[] }
export interface Dashboard { due: { id: string; title: string }[]; tests: { id: number; title: string; score: number | null; createdAt: number; submittedAt: number | null }[]; weak: { id: string; title: string; total: number; correct: number }[]; days: { day: string; total: number; correct: number }[]; last: { id: string; title: string } | null }

export async function api<T>(path: string, body?: unknown): Promise<T> {
  let r: Response;
  try { r = await fetch('/api' + path, body === undefined ? {} : { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }); }
  catch { throw new Error('Không nối được máy chủ. Kiểm tra cửa sổ đang chạy lệnh npm start.'); }
  const data = await r.json().catch(() => ({ error: 'Máy chủ trả lời không đúng định dạng.' }));
  if (!r.ok) throw new Error(data.error);
  return data;
}

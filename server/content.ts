import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseQuestions, type Spec } from './quiz.ts';

export const ROOT = join(import.meta.dirname, '..');
export interface Lesson { id: string; course: string; chapter: number; pos: number; title: string; sections: string; ready: boolean; minutes: number; parts: { title: string; body: string }[]; questions: Spec[] }
export interface Course { id: string; title: string; source: string; chapters: string[]; lessons: Lesson[] }

export function parseLesson(text: string) {
  const [head, ...rest] = text.replace(/\r/g, '').split(/^# /m);
  const parts = rest.map((r) => { const n = r.indexOf('\n'); return { title: r.slice(0, n).trim(), body: r.slice(n + 1).trim() }; });
  const quiz = parts.find((p) => p.title === 'Câu hỏi');
  return { minutes: Number(head.match(/time: (\d+)/)?.[1] ?? 20), parts: parts.filter((p) => p !== quiz), questions: quiz ? parseQuestions(quiz.body) : [] };
}

export function loadContent(dir = join(ROOT, 'content')): Course[] {
  const courses: Course[] = [];
  for (const line of readFileSync(join(dir, 'syllabus.txt'), 'utf8').split(/\r?\n/)) {
    if (!line.trim()) continue;
    const c = courses.at(-1)!, cells = line.replace(/^[@#] /, '').split(' | ').map((s) => s.trim());
    if (line[0] === '@') courses.push({ id: cells[0], title: cells[1], source: cells[2], chapters: [], lessons: [] });
    else if (line[0] === '#') c.chapters.push(cells[0]);
    else {
      const file = join(dir, c.id, cells[0] + '.md'), ready = existsSync(file);
      const body = ready ? parseLesson(readFileSync(file, 'utf8')) : { minutes: 0, parts: [], questions: [] };
      c.lessons.push({ id: `${c.id}/${cells[0]}`, course: c.id, chapter: c.chapters.length, pos: c.lessons.length + 1, title: cells[1], sections: cells[2], ready, ...body });
    }
  }
  return courses;
}

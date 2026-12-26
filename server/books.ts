// The textbooks in sources/. They stay on this computer: only the local MCP server may import this file.
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { ROOT } from './content.ts';
import { createIndex, terms } from './search.ts';

export interface Section { book: string; no: string; title: string; from: number; to: number }
/** Page numbers are PDF pages. The number printed on the page is `page - offset`. */
export interface Book { id: string; title: string; pdf: string; offset: number; pages: number; sections: Section[] }
export const BOOKS: Book[] = JSON.parse(readFileSync(join(import.meta.dirname, 'books.json'), 'utf8'))
  .map((b: any) => ({ ...b, sections: b.sections.map(([no, title, from, to]: [string, string, number, number]) => ({ book: b.id, no, title, from, to })) }));

export const bookOf = (id: string) => { const b = BOOKS.find((x) => x.id === id); if (!b) throw new Error(`Không có sách "${id}". Các sách: ${BOOKS.map((x) => x.id).join(', ')}.`); return b; };
export const sectionOf = (book: string, no: string) => {
  const b = bookOf(book), s = b.sections.find((x) => x.no === no.toUpperCase());
  if (!s) throw new Error(`Sách ${book} không có mục ${no}. Các mục: ${b.sections.map((x) => x.no).join(', ')}.`);
  return s;
};

/** Textbook sections behind a lesson, from its syllabus line: "T1: 5.1, 5.2; T2: 1.1", "11.4-11.7" or "A, D". */
export function sectionsOf(course: string, text: string): Section[] {
  return text.split(';').flatMap((part) => {
    const m = part.trim().match(/^(?:T([12]): )?(.+)$/)!, book = m[1] ? `calc${m[1]}` : course === 'dai-so' ? 'linalg' : 'stats';
    return m[2].split(',').flatMap((x) => {
      const [a, b] = x.trim().split('-'); if (!b) return [sectionOf(book, a)];
      const all = bookOf(book).sections; return all.slice(all.indexOf(sectionOf(book, a)), all.indexOf(sectionOf(book, b)) + 1);
    });
  });
}

const run = promisify(execFile);
export function openBooks(dir = join(ROOT, 'sources')) {
  const cache = new Map<string, string[]>();
  /** The text of each page; pdftotext ends every page with a form feed. */
  const pagesOf = (id: string) => {
    let p = cache.get(id);
    if (!p) {
      const file = join(dir, bookOf(id).id + '.txt');
      if (!existsSync(file)) throw new Error(`Máy này không có chữ của sách "${id}" (${file}). Phần bài học của Ô Ly vẫn dùng được.`);
      cache.set(id, p = readFileSync(file, 'utf8').replace(/\r/g, '').split('\f'));
    }
    return p;
  };
  let index: { page: [string, number][]; find: ReturnType<typeof createIndex> } | null = null;
  return {
    has: (id: string) => existsSync(join(dir, id + '.txt')),
    text: (id: string, page: number) => {
      const b = bookOf(id);
      if (page < 1 || page > b.pages) throw new Error(`Sách ${id} có trang PDF từ 1 đến ${b.pages}.`);
      return (pagesOf(id)[page - 1] ?? '').replace(/[ \t]+$/gm, '').replace(/ {3,}/g, '   ').replace(/\n{3,}/g, '\n\n').trim();
    },
    /** Best pages inside the numbered sections: front matter, answer lists and the index would only repeat the words. */
    search(query: string, only: string | undefined, limit: number) {
      if (!index) {
        const page: [string, number][] = [], docs: string[] = [];
        for (const b of BOOKS) if (existsSync(join(dir, b.id + '.txt'))) {
          const text = pagesOf(b.id);
          for (let n = 1; n <= b.pages; n++) {
            const at = b.sections.filter((s) => n >= s.from && n <= s.to); if (!at.length) continue;
            page.push([b.id, n]); docs.push(at.map((s) => s.title).join('\n') + '\n' + (text[n - 1] ?? ''));
          }
        }
        if (!docs.length) throw new Error(`Máy này không có sách gốc trong ${dir}. Phần bài học của Ô Ly vẫn dùng được.`);
        index = { page, find: createIndex(docs) };
      }
      const { page, find } = index, words = new Set(terms(query).filter((t) => !t.includes(' ') && t.length > 2));
      return find(query).map(([i]) => page[i]).filter(([b]) => !only || b === only).slice(0, limit).map(([book, n]) => {
        const lines = pagesOf(book)[n - 1].split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
        const hits = lines.map((l) => new Set(terms(l).filter((t) => words.has(t))).size), best = Math.max(0, hits.indexOf(Math.max(...hits)));
        return { book, page: n, sections: bookOf(book).sections.filter((s) => n >= s.from && n <= s.to), snippet: lines.slice(Math.max(0, best - 1), best + 2).join(' ').slice(0, 280) };
      });
    },
    /** A picture of the page. The formulas of the Calculus books exist only as pictures. */
    async image(id: string, page: number): Promise<string> {
      const file = join(dir, bookOf(id).pdf), out = mkdtempSync(join(tmpdir(), 'oly-'));
      try {
        if (!existsSync(file)) throw new Error('không có tệp PDF trong sources/');
        await run(process.env.OLY_PDFTOPPM ?? 'pdftoppm', ['-jpeg', '-r', '110', '-f', String(page), '-l', String(page), file, join(out, 'p')], { timeout: 30_000, windowsHide: true });
        return readFileSync(join(out, readdirSync(out)[0])).toString('base64');
      } catch (e: any) { throw new Error(e.code === 'ENOENT' ? 'chưa cài Poppler (lệnh pdftoppm)' : e.message); } finally { rmSync(out, { recursive: true, force: true }); }
    },
  };
}

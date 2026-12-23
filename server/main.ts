import { existsSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { createApp } from './app.ts';
import { loadContent, ROOT } from './content.ts';
import { openDb } from './db.ts';

const port = Number(process.env.PORT ?? 4321), hostname = process.env.HOST ?? '127.0.0.1';
const db = openDb(process.env.OLY_DB ?? join(ROOT, 'data/oly.db'), loadContent());
const app = createApp(db);
const dist = join(ROOT, 'dist');
if (existsSync(dist)) {
  app.use('*', serveStatic({ root: relative(process.cwd(), dist) || '.' }));
  const page = readFileSync(join(dist, 'index.html'), 'utf8');
  app.get('*', (c) => c.html(page));
}
serve({ fetch: app.fetch, port, hostname }, () => console.log(`Ô Ly chạy tại http://localhost:${port}`));

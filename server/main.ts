import { existsSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { createApp } from './app.ts';
import { loadContent, ROOT } from './content.ts';
import { openSqlite, sync } from './db.ts';

const port = Number(process.env.PORT ?? 4321), hostname = process.env.HOST ?? '127.0.0.1';
const db = await openSqlite(process.env.OLY_DB ?? join(ROOT, 'data/oly.db'));
await sync(db, loadContent());
const app = createApp(db);
const dist = join(ROOT, 'dist');
if (existsSync(dist)) {
  app.use('*', serveStatic({ root: relative(process.cwd(), dist) || '.' }));
  // Read per request: a rebuild changes the hashed asset names while the server runs.
  app.get('*', (c) => c.html(readFileSync(join(dist, 'index.html'), 'utf8')));
}
serve({ fetch: app.fetch, port, hostname }, () => console.log(`Ô Ly chạy tại http://localhost:${port}`));

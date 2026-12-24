// Build for Vercel (Build Output API v3): static site, one function for /api, and lesson files into Postgres.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import pg from 'pg';
import { build } from 'vite';
import { loadContent } from '../server/content.ts';
import { createPostgresSchema, openPostgres, sync } from '../server/db.ts';

const out = '.vercel/output', fn = `${out}/functions/api.func`;
rmSync(out, { recursive: true, force: true });
mkdirSync(fn, { recursive: true });
await build();
cpSync('dist', `${out}/static`, { recursive: true });
await build({ configFile: false, publicDir: false, ssr: { noExternal: true, external: ['pg-native'] }, build: { ssr: 'server/vercel.ts', outDir: fn, emptyOutDir: true, target: 'node24', rollupOptions: { output: { entryFileNames: 'index.mjs' } } } });
const json = (file: string, x: unknown) => writeFileSync(file, JSON.stringify(x, null, 2));
json(`${fn}/.vc-config.json`, { runtime: 'nodejs24.x', handler: 'index.mjs', launcherType: 'Nodejs', maxDuration: 15, regions: ['sin1'] });
json(`${out}/config.json`, {
  version: 3,
  routes: [
    { src: '/(.*)', headers: { 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'same-origin' }, continue: true },
    { src: '/assets/(.*)', headers: { 'Cache-Control': 'public, max-age=31536000, immutable' }, continue: true },
    { handle: 'filesystem' },
    { src: '/api/(.*)', dest: '/api' },
    { src: '/assets/(.*)', status: 404 },
    { src: '/(.*)', dest: '/index.html' },
  ],
});
if (process.env.DATABASE_URL) {
  const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL, max: 1 });
  await createPostgresSchema(pool);
  await sync(openPostgres(pool), loadContent());
  await pool.end();
  console.log('Đã ghi bài học vào Postgres.');
} else if (process.env.VERCEL) throw new Error('Thiếu DATABASE_URL.');

// Records the lesson videos of scripts/video.html to web/public/video/*.webm with headless Chrome.
// node scripts/video.mjs [id ...]        record (all scenes when no id is given)
// node scripts/video.mjs --still id 1,5  save still frames to data/still-<id>.png
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..'), page = readFileSync(join(root, 'scripts/video.html'), 'utf8');
const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const all = [...page.matchAll(/^  '?([a-z-]+)'?: \{ T:/gm)].map((m) => m[1]);

const args = process.argv.slice(2), still = args[0] === '--still', ids = still ? [args[1]] : args.length ? args : all;
const out = join(root, 'web/public/video'), done = new Map();
const server = createServer((q, r) => {
  const u = new URL(q.url, 'http://x');
  if (u.pathname.startsWith('/font/')) return r.end(readFileSync(join(root, `node_modules/@fontsource/andika/files/andika-${u.pathname.slice(6).replace(/[^a-z-]/g, '')}-400-normal.woff2`)));
  if (u.pathname !== '/save') return r.setHeader('content-type', 'text/html'), r.end(page);
  const parts = []; q.on('data', (d) => parts.push(d)).on('end', () => { r.end(); done.get(u.searchParams.get('id'))?.(u.searchParams.get('error'), Buffer.concat(parts)); });
});

/** Runs Chrome with its own profile. Resolves when it exits; stop() ends it early. */
function run(...a) {
  const dir = mkdtempSync(join(tmpdir(), 'oly-')), k = spawn(chrome, ['--headless=new', '--no-first-run', '--hide-scrollbars', `--user-data-dir=${dir}`, ...a], { stdio: 'ignore' });
  const end = new Promise((ok) => k.on('exit', ok)).then(() => { try { rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* Windows can hold a lock for a moment; the folder is in the temp directory */ } });
  return { end, stop: () => k.kill() };
}
async function record(id, at) {
  const c = run(`${at}?id=${id}`); let timer;
  const error = await new Promise((ok) => { timer = setTimeout(() => ok('quá 60 giây'), 60000); done.set(id, (e, b) => { if (!e) { writeFileSync(join(out, id + '.webm'), b); console.log(id, (b.length / 1e6).toFixed(2) + ' MB'); } ok(e); }); });
  clearTimeout(timer); c.stop(); await c.end; if (error) { console.error(id, error); process.exitCode = 1; }
}

server.listen(0, '127.0.0.1', async () => {
  const at = `http://127.0.0.1:${server.address().port}/`; mkdirSync(out, { recursive: true }); mkdirSync(join(root, 'data'), { recursive: true });
  if (still) await run('--virtual-time-budget=4000', `--window-size=1000,${560 * args[2].split(',').length}`, `--screenshot=${join(root, `data/still-${ids[0]}.png`)}`, `${at}?id=${ids[0]}&t=${args[2]}`).end;
  else { const left = [...ids]; await Promise.all([0, 1].map(async () => { while (left.length) await record(left.shift(), at); })); } // two at a time: encoding fills the CPU
  server.close(); server.closeAllConnections();
});

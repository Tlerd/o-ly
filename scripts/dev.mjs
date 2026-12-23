import { spawn } from 'node:child_process';
const run = (...a) => spawn(process.execPath, a, { stdio: 'inherit' });
const kids = [run('--watch-path=server', '--watch-path=content', 'server/main.ts'), run('node_modules/vite/bin/vite.js')];
process.on('exit', () => kids.forEach((k) => k.kill()));
process.on('SIGINT', () => process.exit());

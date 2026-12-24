// Puts explanations under the formulas of lessons. Input file: "@@ lesson id", then one block per formula, blocks separated by "--".
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
for (const part of readFileSync(process.argv[2], 'utf8').replace(/\r/g, '').split(/^@@ /m).slice(1)) {
  const nl = part.indexOf('\n'), id = part.slice(0, nl).trim(), blocks = part.slice(nl + 1).split(/^--\n/m).map((b) => b.trim().split('\n').map((x) => '  ' + x.trim()).join('\n'));
  const file = join(import.meta.dirname, '../content', id + '.md'), text = readFileSync(file, 'utf8').replace(/\r/g, '');
  const a = text.indexOf('# Công thức\n') + 12, b = text.indexOf('\n# ', a), heads = text.slice(a, b).split('\n').filter((l) => l.startsWith('- '));
  if (heads.length !== blocks.length) { console.log(`${id}: ${heads.length} công thức, ${blocks.length} giải thích`); process.exitCode = 1; continue; }
  writeFileSync(file, text.slice(0, a) + heads.map((h, i) => h + '\n' + blocks[i]).join('\n') + text.slice(b));
}

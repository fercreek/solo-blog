// Fails when a text block gets a reading-width cap (max-width in ch) without being
// centered. A capped paragraph inside a wider container sits on the left and leaves
// an empty strip on the right (incident 5-dec-2026, About and Home).
// Allowed: the same CSS block also sets margin(-inline/-left/-right) to auto,
// or carries the comment `measure-ok: <reason>`.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('../src', import.meta.url).pathname;
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(jsx?|tsx?|css)$/.test(name)) files.push(p);
  }
})(root);

const problems = [];
for (const file of files) {
  const src = readFileSync(file, 'utf8');
  // A "block" is the text between braces or styled-component backticks.
  const blockRe = /[{`]([^{}`]*max-width:\s*[\d.]+ch[^{}`]*)[}`]/g;
  let m;
  while ((m = blockRe.exec(src))) {
    const block = m[1];
    const centered = /margin(-inline|-left|-right)?\s*:[^;]*\bauto\b/.test(block);
    if (centered || /measure-ok:/.test(block)) continue;
    const line = src.slice(0, m.index).split('\n').length;
    problems.push(`${file.replace(root, 'src')}:${line}`);
  }
}

if (problems.length) {
  console.error('Reading-width cap without centering (add margin-inline: auto or remove the cap):');
  for (const p of problems) console.error('  ' + p);
  process.exit(1);
}
console.log('check-measure: ok');

// Fails if banned words from the brief appear in src/ copy. Usage: node scripts/copy-check.mjs [dir]
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.argv[2] ?? 'src';
const waivers = JSON.parse(readFileSync(new URL('./copy-waivers.json', import.meta.url), 'utf8'));

const banned =
  /\b(best|top|no\.? ?1|guarantee(?:d|s)?|flawless|perfect(?:ly)?|permanent(?:ly)?|instant(?:ly)?|painless|miracle|transform(?:ation|ative|s|ed|ing)?|anti-ageing cure|offer|deals?|limited slots)\b/gi;

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    return e.isDirectory() ? walk(p) : /\.(js|jsx)$/.test(e.name) ? [p] : [];
  });

const hits = [];
for (const file of walk(root)) {
  if (waivers.files.some((f) => file.endsWith(f))) continue;
  readFileSync(file, 'utf8').split('\n').forEach((raw, i) => {
    if (raw.trimStart().startsWith('import ')) return;
    let line = raw;
    for (const phrase of waivers.phrases) line = line.replace(new RegExp(phrase, 'gi'), ' ');
    for (const m of line.matchAll(banned)) {
      const before = line[m.index - 1];
      const after = line.slice(m.index + m[0].length).trimStart()[0];
      const quoted = (before === "'" || before === '"') && after === before;
      // shortcut: a bare `top:` / `transform:` key or a quoted CSS name is treated as code, not copy; upgrade to a real JSX text scan if misses appear.
      if (after === ':' || quoted) continue;
      hits.push(`${file}:${i + 1}: "${m[0]}"`);
    }
  });
}

if (hits.length) {
  console.log(`Banned words found:\n${hits.join('\n')}`);
  process.exit(1);
}
console.log('copy-check: ok');

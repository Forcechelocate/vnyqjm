#!/usr/bin/env node
/**
 * Keeps every indicator self-contained: copies three shared blocks into each file in indicators/,
 * between its markers.
 *
 *   TSBStyle  library/TSBStyle.pine, between "// ---- TSBStyle:begin ----" and "// ---- TSBStyle:end ----",
 *             with "export " taken off (a plain script cannot export)
 *   common    src/common.pine (the inputs every indicator shares, and emit())
 *   outputs   src/outputs.pine (the Data Window values, the alert conditions, the notice)
 *
 *   node scripts/sync-style.mjs            rewrite the indicators
 *   node scripts/sync-style.mjs --check    exit 1 if any indicator is out of date (for CI)
 *   node scripts/sync-style.mjs --import <user>/TSBStyle/<version>
 *                                          also write dist/import/<file>.pine: the same indicators
 *                                          importing the published library instead of the copy
 *
 * No dependencies; Node 18 or later.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const args = process.argv.slice(2);
const check = args.includes('--check');
const importAt = args.includes('--import') ? args[args.indexOf('--import') + 1] : null;
if (args.includes('--import') && !/^[\w-]+\/TSBStyle\/\d+$/.test(importAt ?? '')) {
  console.error('--import needs the published path, such as TradingSignalBot/TSBStyle/1');
  process.exit(2);
}

const between = (src, name, file) => {
  const a = `// ---- ${name}:begin ----\n`, b = `// ---- ${name}:end ----`;
  const i = src.indexOf(a), j = src.indexOf(b);
  if (i < 0 || j < i) throw new Error(`${file}: no ${name} markers`);
  return { head: src.slice(0, i + a.length), body: src.slice(i + a.length, j), tail: src.slice(j) };
};

const lib = between(read('library/TSBStyle.pine'), 'TSBStyle', 'library/TSBStyle.pine').body;
const exported = [...lib.matchAll(/^export (type )?(\w+)/gm)].map((m) => ({ name: m[2], type: !!m[1] }));
const BLOCKS = {
  TSBStyle: '// Inline copy of library/TSBStyle.pine (scripts/sync-style.mjs writes it: edit the library, not this).\n'
    + lib.replace(/^\/\/ The block between these two markers[^\n]*\n\/\/[^\n]*\n\n?/m, '').replace(/^export /gm, ''),
  common: read('src/common.pine'),
  outputs: read('src/outputs.pine'),
};

const fill = (src, file) => {
  for (const [name, body] of Object.entries(BLOCKS)) {
    const p = between(src, name, file);
    src = p.head + body + (body.endsWith('\n') ? '' : '\n') + p.tail;
  }
  return src;
};

/** The import variant: the inline block becomes one import line; the library's names get "tsb.". */
const imported = (src, file) => {
  const p = between(src, 'TSBStyle', file);
  const prefix = (s) => exported.reduce((acc, { name, type }) => acc.replace(type ? new RegExp(`(?<![\\w.])${name}\\b`, 'g') : new RegExp(`(?<![\\w.])${name}(?=\\s*\\()`, 'g'), `tsb.${name}`), s);
  return prefix(p.head) + `import ${importAt} as tsb\n` + prefix(p.tail);
};

const dir = path.join(ROOT, 'indicators');
let stale = 0;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.pine')).sort()) {
  const file = path.join('indicators', f), before = read(file), after = fill(before, file);
  if (before !== after) {
    stale++;
    if (check) console.error(`out of date: ${file}`);
    else { fs.writeFileSync(path.join(ROOT, file), after); console.log(`wrote ${file}`); }
  }
  if (importAt && !check) {
    const out = path.join(ROOT, 'dist', 'import', f);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, imported(after, file));
    console.log(`wrote dist/import/${f}`);
  }
}
if (check && stale) process.exit(1);
if (check) console.log('indicators up to date');

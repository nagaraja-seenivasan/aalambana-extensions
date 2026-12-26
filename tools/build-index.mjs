// Checks every extension and writes index.json, the list the app reads. With --check it only says whether index.json is up to date.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'extensions');
const FILE = /^[A-Za-z0-9][\w.-]{0,79}\.(md|txt|json|csv|toml|yaml|yml|xml|html|css|js|ts|py|rs|kt|gradle|sh|sql|svg)$/;
const wrong = [];
const extensions = [];

for (const id of readdirSync(dir).sort()) {
  const at = path.join(dir, id);
  const bad = (why) => wrong.push(`${id}: ${why}`);
  if (!statSync(at).isDirectory()) { bad('only folders belong in extensions/'); continue; }
  if (!/^[a-z0-9][a-z0-9-]{1,39}$/.test(id)) bad('the folder name must have small letters, digits and dashes');
  let meta = {};
  try {
    meta = JSON.parse(readFileSync(path.join(at, 'meta.json'), 'utf8'));
  } catch (err) {
    bad(`meta.json: ${err.message}`);
  }
  for (const [key, max] of [['name', 40], ['summary', 200], ['version', 20]]) {
    if (typeof meta[key] !== 'string' || !meta[key].trim() || meta[key].length > max) bad(`meta.json needs "${key}", up to ${max} characters`);
  }
  for (const n of meta.needs || []) {
    if (!/^[\w.+-]{1,40}$/.test(n.cmd || '') || !/^[a-z0-9][a-z0-9+.-]{0,60}$/.test(n.package || '') || !n.name) bad('each of "needs" has a cmd, a package and a name');
  }
  if (!existsSync(path.join(at, 'EXTENSION.md'))) bad('EXTENSION.md is missing');
  else if (readFileSync(path.join(at, 'EXTENSION.md'), 'utf8').length > 2000) bad('EXTENSION.md is over 2 000 characters');
  const library = existsSync(path.join(at, 'library')) ? readdirSync(path.join(at, 'library')).sort() : [];
  for (const f of library) {
    if (!FILE.test(f)) bad(`library/${f}: not a name or a type that the app takes`);
    if (statSync(path.join(at, 'library', f)).size > 200_000) bad(`library/${f} is over 200 KB`);
  }
  if (library.length > 59) bad('more than 59 files in library/');
  for (const f of readdirSync(at)) if (!['meta.json', 'EXTENSION.md', 'library'].includes(f)) bad(`${f} doesn't belong here`);
  const files = ['EXTENSION.md', ...library.map((f) => `library/${f}`)].filter((f) => existsSync(path.join(at, f)));
  extensions.push({
    id, name: meta.name, summary: meta.summary, version: meta.version, needs: meta.needs || [],
    files: files.map((f) => ({ path: f, sha256: createHash('sha256').update(readFileSync(path.join(at, f))).digest('hex') })),
  });
}

if (wrong.length) {
  console.error(wrong.join('\n'));
  process.exit(1);
}
const text = JSON.stringify({ format: 1, extensions }, null, 2) + '\n';
const file = path.join(root, 'index.json');
if (process.argv.includes('--check')) {
  if (!existsSync(file) || readFileSync(file, 'utf8') !== text) {
    console.error('index.json is out of date. Run: node tools/build-index.mjs');
    process.exit(1);
  }
  console.log(`${extensions.length} extensions, index.json is up to date`);
} else {
  writeFileSync(file, text);
  console.log(`Wrote index.json with ${extensions.length} extensions`);
}

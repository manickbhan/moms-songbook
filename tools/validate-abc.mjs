#!/usr/bin/env node
// Lints songs/*.abc: fields, final barline, w:-syllable vs note-count alignment, T: vs md title.
import { readdir, readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SONGS_DIR = join(ROOT, 'songs');
const files = (await readdir(SONGS_DIR)).filter((f) => f.endsWith('.abc')).sort();
const errs = [], seenX = new Set();
const noteCount = (line) => {
  const bare = line.replace(/"[^"]*"/g, '').replace(/\{[^}]*\}/g, '').replace(/\([^)]*\)/g, '');
  return (bare.match(/[A-Ga-g](?:[',]?\d*(?:\/\d+)?)*/g) || []).length;
};
const sylCount = (line) => line.replace(/^w:\s*/, '').trim().split(/\s+/).filter((t) => t && !/^[-_*]+$/.test(t)).length;
for (const f of files) {
  const src = await readFile(join(SONGS_DIR, f), 'utf8');
  const x = src.match(/^X:\s*(\d+)/m);
  if (!x) errs.push(`${f}: missing X:`);
  else if (seenX.has(x[1])) errs.push(`${f}: duplicate X: ${x[1]}`);
  else seenX.add(x[1]);
  for (const field of ['T:', 'K:', 'M:', 'L:'])
    if (!new RegExp(`^${field}`, 'm').test(src)) errs.push(`${f}: missing ${field}`);
  const t = src.match(/^T:\s*(.+)$/m);
  if (t) {
    const mdPath = join(SONGS_DIR, f.replace(/\.abc$/, '.md'));
    try { const md = await readFile(mdPath, 'utf8'); const h = md.match(/^#\s+(.+)$/m); if (h && h[1].trim() !== t[1].trim()) errs.push(`${f}: T: "${t[1].trim()}" != md title "${h[1].trim()}"`); } catch {}
  }
  const lines = src.split('\n');
  const musicLines = lines.map((l, i) => ({ l, i })).filter(({ l }) => l.includes('|') && !/^[A-Za-z]:/.test(l));
  if (musicLines.length < 2) errs.push(`${f}: fewer than 2 music lines — likely truncated`);
  if (!/^w:/m.test(src)) errs.push(`${f}: no w: lyric lines`);
  const last = (musicLines[musicLines.length - 1] || {}).l || '';
  if (musicLines.length && !/\|(\]|\||)$/.test(last.trim())) errs.push(`${f}: last music line has no final barline (|] or || or |)`);
  for (let k = 0; k < lines.length - 1; k++) {
    if (!/^w:/.test(lines[k])) continue;
    let j = k - 1;
    while (j >= 0 && !lines[j].includes('|')) j--;
    if (j < 0) continue;
    const notes = noteCount(lines[j]), syls = sylCount(lines[k]);
    if (notes !== syls) errs.push(`${f}:${k + 1}: ${syls} syllables vs ${notes} notes (music line ${j + 1})`);
  }
  for (const lone of lines) if (/^\s*\|\]\s*$/.test(lone)) errs.push(`${f}: lone |] line — append to previous music line`);
}
if (errs.length) { console.error(`ABC validation failed (${errs.length}):\n` + errs.join('\n')); process.exit(1); }
console.log(`ABC OK: ${files.length} file(s)`);

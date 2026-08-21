#!/usr/bin/env node
// Packages the markdown + ABC songbook into a single framework-agnostic JSON asset.
// Output: dist/songbook.json — consumed by the PWA (and any future Capacitor/RN/Flutter app).
import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SONGS_DIR = join(ROOT, 'songs');
const DIST_DIR = join(ROOT, 'dist');

const field = (md, label) => {
  const m = md.match(new RegExp(`\\*\\*${label}:\\*\\*\\s*([^\\n*]+?)(?=\\s*\\*\\*|\\n|$)`, 'i'));
  return m ? m[1].trim() : null;
};

const lyricsOf = (md) => {
  const m = md.match(/^##\s+Lyrics\s*$([\s\S]*?)(?=^##\s+|$(?![\s\S]))/m);
  return m ? m[1].trim() : '';
};

const parseSong = (filename, md, abc) => {
  const m = filename.match(/^(\d+)-(.+)\.md$/);
  const number = m ? parseInt(m[1], 10) : null;
  const slug = m ? m[2] : basename(filename, '.md');
  const t = md.match(/^#\s+(.+)$/m);
  return {
    number,
    slug,
    file: `songs/${filename}`,
    title: t ? t[1].trim() : slug,
    artist: field(md, 'Artist'),
    key: field(md, 'Key'),
    feel: field(md, 'Feel'),
    category: field(md, 'Category'),
    lyrics: lyricsOf(md),
    abc,
    markdown: md,
  };
};

const files = (await readdir(SONGS_DIR)).filter((f) => f.endsWith('.md')).sort();
const songs = [];
for (const f of files) {
  const md = await readFile(join(SONGS_DIR, f), 'utf8');
  let abc = '';
  const abcFile = f.replace(/\.md$/, '.abc');
  try {
    abc = await readFile(join(SONGS_DIR, abcFile), 'utf8');
  } catch {
    console.warn(`⚠ missing melody: songs/${abcFile}`);
  }
  songs.push(parseSong(f, md, abc.trim()));
}
songs.sort((a, b) => (a.number ?? 1e9) - (b.number ?? 1e9));

const bundle = {
  name: "Mom's Songbook",
  subtitle: 'Hymns & Gospel — made with love for your birthday',
  generatedAt: process.env.SOURCE_DATE_EPOCH
    ? new Date(Number(process.env.SOURCE_DATE_EPOCH) * 1000).toISOString().slice(0, 10)
    : new Date().toISOString().slice(0, 10),
  count: songs.length,
  songs,
};
await mkdir(DIST_DIR, { recursive: true });
await writeFile(join(DIST_DIR, 'songbook.json'), JSON.stringify(bundle, null, 2) + '\n');
console.log(`✓ Packaged ${songs.length} songs → dist/songbook.json`);

const warn = (label, bad) => {
  if (bad.length) console.warn(`⚠ ${bad.length} ${label}: ${bad.map((s) => s.file).join(', ')}`);
};
warn('missing title/artist', songs.filter((s) => !s.artist || !s.title));
warn('missing key/category', songs.filter((s) => !s.key || !s.category));
warn('missing lyrics', songs.filter((s) => !s.lyrics));
warn('missing abc', songs.filter((s) => !s.abc));

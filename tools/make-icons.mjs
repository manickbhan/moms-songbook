#!/usr/bin/env node
// Generates the app icon set from a single SVG using ImageMagick (`magick`).
import { writeFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ICONS = join(dirname(fileURLToPath(import.meta.url)), '..', 'app', 'icons');
await mkdir(ICONS, { recursive: true });

const fhole = (cx) => `
  <path transform="translate(${cx},256)" fill="#e0913a" d="
    M0,-92 C 16,-92 24,-78 18,-64 C 12,-52 -2,-46 -2,-30
    C -2,-14 14,-10 14,8 C 14,30 -2,40 -16,40
    C -6,34 2,26 2,12 C 2,-4 -14,-10 -14,-28
    C -14,-50 -2,-62 6,-72 C 12,-80 8,-86 0,-86 Z"/>
  <circle transform="translate(${cx},164)" r="9" fill="#e0913a"/>
  <circle transform="translate(${cx},296)" r="9" fill="#e0913a"/>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="112" fill="#0f0d0b"/>
  <rect x="20" y="20" width="472" height="472" rx="96" fill="none" stroke="#1f1b17" stroke-width="2"/>
  ${fhole(196)} ${fhole(316)}
  <g stroke="#ffd28a" stroke-width="3" opacity="0.85">
    <line x1="244" y1="120" x2="244" y2="392"/>
    <line x1="256" y1="120" x2="256" y2="392"/>
    <line x1="268" y1="120" x2="268" y2="392"/>
  </g>
</svg>`;
await writeFile(join(ICONS, 'icon.svg'), svg);

const png = (out, size, args = []) =>
  execFileSync('magick', ['-background', 'none', '-density', '512',
    join(ICONS, 'icon.svg'), '-resize', `${size}x${size}`, ...args, join(ICONS, out)], { stdio: 'inherit' });
png('icon-180.png', 180);
png('icon-192.png', 192);
png('icon-512.png', 512);
// maskable: pad to keep the art inside the safe zone
execFileSync('magick', ['-background', '#0f0d0b', '-density', '512', join(ICONS, 'icon.svg'),
  '-resize', '410x410', '-gravity', 'center', '-extent', '512x512', join(ICONS, 'icon-512-maskable.png')],
  { stdio: 'inherit' });
console.log('✓ Icons generated in app/icons/');

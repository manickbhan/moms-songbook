#!/usr/bin/env node
import { copyFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
await mkdir(join(ROOT, 'app'), { recursive: true });
await copyFile(join(ROOT, 'dist', 'songbook.json'), join(ROOT, 'app', 'songbook.json'));
console.log('✓ Synced dist/songbook.json → app/songbook.json');

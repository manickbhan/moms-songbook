#!/usr/bin/env node
// Minimal static file server for local PWA testing. No deps.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, dirname, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const APP_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'app');
const PORT = process.env.PORT || 49684; // high/obscure to avoid dev-port collisions
const TYPES = { '.html':'text/html', '.json':'application/json', '.js':'text/javascript',
  '.svg':'image/svg+xml', '.png':'image/png', '.webmanifest':'application/manifest+json' };

createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p === '/' || p === '') p = '/index.html';
    const file = join(APP_DIR, normalize(p));
    if (!file.startsWith(APP_DIR)) { res.writeHead(403).end('forbidden'); return; }
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream',
      'cache-control': 'no-cache' });
    res.end(body);
  } catch { res.writeHead(404, { 'content-type': 'text/plain' }).end('not found'); }
}).listen(PORT, () => console.log(`▶ Songbook PWA → http://localhost:${PORT}  (on phone: http://<your-LAN-ip>:${PORT})`));

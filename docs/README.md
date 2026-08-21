# Rock Cellist — Setlist (PWA)

An installable, **offline** chord-sheet reader for the songbook. Pure HTML/CSS/JS,
zero runtime dependencies. It reads `songbook.json` — the packaged asset built from
the `songs/*.md` files — so the app and the songbook never drift.

## Why a PWA (and not Electron / React Native / Flutter)

The content is read-only chord sheets, so the cheapest, most cross-platform tool wins:

- **Electron** — desktop only. *It cannot produce an iPhone app.* Ruled out.
- **PWA (this)** — installs to the iPhone home screen, runs full-screen, works offline
  at a gig with no signal. Most reach (any browser), least effort.
- **React Native / Flutter** — true native, but overkill for displaying text and a
  much heavier toolchain. Worth it only if native features (audio, tuner, MIDI) arrive.

When App Store distribution is wanted, the **same code** wraps in **Capacitor** → a real
`.ipa`, with ~zero rework. See "Upgrade path" below.

## Run locally

```bash
npm run build     # songs/*.md -> dist/songbook.json -> app/songbook.json
npm run serve     # http://localhost:49684
# or both:
npm run dev
```

To test on your iPhone, serve over your LAN and open `http://<your-mac-LAN-ip>:49684`
in Safari (same Wi-Fi). For a true install you'll want HTTPS (see Deploy).

## Install on iPhone (home-screen app)

1. Open the app URL in **Safari**.
2. Tap **Share → Add to Home Screen**.
3. Launch from the icon — it runs full-screen (standalone), offline-capable.

> iOS only registers the service worker / offline cache over **HTTPS** (or `localhost`).
> Over plain `http://LAN-ip` it still installs and works while online; deploy to any
> static HTTPS host (GitHub Pages, Netlify, Cloudflare Pages) for full offline.

## Features

- Searchable setlist (title / artist / key), tap-through reader
- Chord-aware renderer (monospace chord grids, section headers, cello-note callouts)
- Dark theme (default, stage-friendly) + light toggle — persisted
- Font-size controls — persisted
- **Keep-screen-on** (Wake Lock) — won't sleep mid-song
- Offline app shell via service worker; safe-area insets for the notch

## Files

```
app/
  index.html      single-file UI (inline CSS + JS)
  manifest.json   PWA manifest (standalone, icons)
  sw.js           service worker (offline app shell)
  songbook.json   packaged asset (built — do not hand-edit)
  icons/          generated icon set (svg + png 180/192/512 + maskable)
tools/
  build-songbook.mjs   songs/*.md -> dist/songbook.json
  sync-asset.mjs       dist/songbook.json -> app/songbook.json
  make-icons.mjs       icon.svg + raster PNGs (needs ImageMagick `magick`)
  serve.mjs            static dev server (port 49684)
```

Add a song the normal way (a new `songs/NN-*.md`), then `npm run build` — the app picks it up.

## Upgrade path → App Store (Capacitor)

```bash
npm i -D @capacitor/cli @capacitor/core @capacitor/ios
npx cap init "Rock Cellist" com.rockcellist.setlist --web-dir app
npx cap add ios
npx cap copy
npx cap open ios     # builds in Xcode -> TestFlight / App Store
```

No app rewrite — Capacitor serves the same `app/` web bundle inside a native shell.

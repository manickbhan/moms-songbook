# SPEC — Mom's Songbook (birthday gift PWA)

Audience: Alex Bellinger's mom — loves choir/gospel music, reads sheet music, birthday tomorrow.
Deliverable: warm, large-print, offline-installable songbook PWA built on this repo's existing pipeline.

## Pipeline (keep)
songs/*.md + songs/*.abc -> tools/build-songbook.mjs -> dist/songbook.json -> app/ PWA (index.html, sw.js, manifest.json, icons/).

## Changes
1. **Songs**: replace all 51 rock songs with the 30 in SONGS.md. Per song:
   - `songs/NN-slug.md` — `# Title`, `**Artist:**` (tune origin), `**Key:**`, `**Feel:**` (e.g. "Gentle 3/4" / "Triumphant"), `**Category:**`; `## Lyrics` (all verses, plain lines separated by blank lines); NO chord-shape tables.
   - `songs/NN-slug.abc` — full melody: X:, T:, C: (composer/origin), M:, L:, Q:, K:, first verse lyrics in `w:` lines aligned to notes, `"G"`-style guitar chords above bars for accompaniment.
2. **Builder**: `tools/build-songbook.mjs` — read sibling `.abc` for each song, inline as `abc` field; bundle `name: "Mom's Songbook"`; keep metadata warnings. Add `tools/validate-abc.mjs` (node, no deps): checks per file — unique X:, T: matches md title, K: present, bar lines balanced (| count parity), w: syllable count sanity vs note count; run it from `npm run build` and fail the build on error.
3. **App** (`app/index.html`, vanilla JS only):
   - Vendor `abcjs-basic-min.js` (from unpkg/cdn pin, commit the file) to `app/vendor/abcjs-basic-min.js`; add to sw.js ASSETS and bump VERSION.
   - Song list: title + category + key, search box, warm cream/sepia theme, base font 18px+.
   - Song view: sheet music rendered with `ABCJS.renderAbc` (responsive width), lyrics below in 20px+ serif, Play/Stop button using `ABCJS.synth` (SynthController) — melody + chords, tempo slider (60–140%), grace-note-free simple playback, iOS Web Audio unlock on first tap (resume AudioContext inside the click handler).
   - Title/branding: "Mom's Songbook — Hymns & Gospel", subtitle "Made with love for your birthday".
   - manifest.json: new name/short_name "Mom's Songbook", theme #6b4f2f background #faf4e8; regenerate icons via tools/make-icons.mjs with a simple music-note SVG.
4. **README.md**: rewrite for the gift repo (what it is, how to build, how to install on iPhone: serve over HTTPS, Share → Add to Home Screen).

## Constraints
- ALL songs public domain — verify against SONGS.md list only; do not add others.
- Offline-first: SW caches everything; no runtime network calls (no CDN at runtime — vendor the abcjs file).
- No new npm dependencies; node >= 18 stdlib only.
- iOS Safari PWA quirks: audio needs user-gesture unlock; add `apple-mobile-web-app-capable` meta; display: standalone.
- Accessibility: large text, high contrast, no reliance on hover.

## Verify (must pass before commit)
- `npm run build` (builds + validates ABC).
- `node tools/serve.mjs &` then `curl -s localhost:PORT/` contains title; songbook.json count == 30, every song has non-empty abc + lyrics.
- No console errors when opening app/index.html in a browser (manual check by builder).

# Mom's Songbook — Hymns & Gospel

A birthday gift: an offline, installable songbook for someone who loves choir and gospel music.
30 public-domain hymns and spirituals — **Down to the River to Pray**, *Amazing Grace*, *It Is Well with My Soul*, and more — each with:

- Real sheet music (rendered from ABC notation, no internet needed)
- Full lyrics in large print
- A play-along track (synthesized from the notation — press play and sing)
- Search, dark/light theme, text sizing, keep-screen-on

Built on the original songbook PWA pipeline: `songs/*.md` + `songs/*.abc` → `tools/build-songbook.mjs` → `songbook.json` → static app in `app/`.

## Build & run locally

```
npm run build     # packages songs, lints ABC, syncs app assets
npm run serve     # local server for the app
```

## Install on an iPhone

1. Open the hosted app URL in **Safari** (not Chrome).
2. Tap **Share** → **Add to Home Screen** → **Add**.
3. It launches full-screen like a native app and works offline — sheet music and lyrics always; play-along audio needs internet the first time only.

All songs are public domain (pre-1929 hymns and traditional spirituals). No copyrighted material.

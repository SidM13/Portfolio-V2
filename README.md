# Portfolio V2 — Siddharth Manchanda

**Live:** https://sidm13.github.io/Portfolio-V2/

Version 2 of Siddharth Manchanda's portfolio: the dark "Building clarity across audit,
operations, and AI-enabled transformation" design, originally built in Lovable
(https://siddharth-growth-story.lovable.app/).

| Version | Live link | Status |
|---|---|---|
| V1 (current, official) | https://sidm13.github.io/ | Live portfolio |
| V2 (this repo) | https://sidm13.github.io/Portfolio-V2/ | Kept for later use |
| V3 | https://sidm13.github.io/Portfolio-V3/ | Kept for later use |

## How this repo works

- The source is a snapshot of the Lovable project (private repo `SidM13/siddharth-growth-story`).
- Every push to `main` builds the site with GitHub Actions and publishes it to GitHub Pages.
- Changes made for GitHub Pages hosting:
  - `vite.config.ts`: serve from `/Portfolio-V2/`, static build (no Cloudflare server), prerendered home page
  - `src/router.tsx`: router `basepath: "/Portfolio-V2"`
  - Resume and favicon links prefixed with `/Portfolio-V2/`
  - `scripts/fetch-lovable-assets.mjs`: copies Lovable-hosted logos into the build

## Updating from Lovable

Edits made in Lovable do **not** reach this site automatically. To update: copy the latest
source from `SidM13/siddharth-growth-story` into this repo, re-apply the four hosting changes
above, and push to `main`.

## Run locally

```bash
bun install
node scripts/fetch-lovable-assets.mjs
bun run dev
```

> The previous Portfolio-V2 draft (React/Vite, light theme) is preserved in this repo's git history.

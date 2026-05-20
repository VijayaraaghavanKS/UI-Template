# Cold-DM templates — Vercel deploy

This repo contains N Next.js apps as direct subfolders. A single Vercel
project deploys all of them as one combined static site, with each app
mounted under its own URL path:

```
https://<your-domain>/             ← index page listing apps
https://<your-domain>/template-1/  ← sam(vague)
https://<your-domain>/template-2/  ← vijay(detailed)
https://<your-domain>/template-3/  ← vijay(detailed)+sam(vague)
```

Slugs are assigned `template-1`, `template-2`, ... by sorting the subfolder
names alphabetically (case-insensitive) at build time. Both Next.js apps and
plain static folders share the same numbering. Loose root files (e.g.
`hello.html`) keep their own filename and don't take a `template-N` slot.

Caveat: if you add a new folder whose name sorts in the middle of the
existing list, the later folders' numbers will shift. Rename folders so they
sort in the order you want, or pin slugs explicitly in `assignSlugs()` in
`scripts/build-all.mjs` if that bites you.

**Adding a new app folder later just works.** Drop another Next.js project
in as a subfolder, commit, push — the next build auto-discovers it (anything
with a `package.json` that depends on `next`), builds it, and mounts it at
`/<slug>/`. No Vercel config changes needed.

You can also drop in:

- **Plain static folders** — any direct child folder *without* a Next.js
  `package.json` (e.g. just an `index.html` + assets) is copied as-is to
  `/<folder-slug>/`. Heavy dirs like `node_modules`, `.git`, `.next` etc.
  are skipped during the copy.
- **Loose static files at the repo root** — drop a `landing.html`,
  `about.html`, an image, a PDF, etc. directly at the repo root and it
  ships to `/<file-name>` verbatim. Recognized extensions: html, htm, css,
  js, mjs, png/jpg/jpeg/gif/svg/webp/ico/bmp/avif, woff/woff2/ttf/otf/eot,
  pdf, txt, xml, json, webmanifest, map, mp4/webm/mp3/wav/ogg.
- **A custom root `index.html`** — if you ship one, it wins over the
  auto-generated landing page. The landing page generator only fires when
  no `index.html` exists at the root.

## How it works

`vercel.json` at the root tells Vercel:
- framework: none (we orchestrate the build ourselves)
- buildCommand: `node scripts/build-all.mjs`
- outputDirectory: `out`

`scripts/build-all.mjs`:
1. Scans direct subfolders. Anything containing a `package.json` with `next`
   in deps is treated as an app.
2. Slugifies the folder name. `sam(vague)` → `sam-vague`,
   `vijay(detailed)+sam(vague)` → `vijay-detailed-plus-sam-vague`.
3. Backs up the app's `next.config.*` and writes a temporary wrapper that
   merges the app's config with:
   - `output: "export"`  — static export, so all apps can live in one site
   - `basePath: "/<slug>"` and `assetPrefix: "/<slug>/"` — so links resolve
     correctly when served from a sub-path
   - `trailingSlash: true`
   - `images.unoptimized: true` — required for `output: 'export'`
4. Runs `npm ci && next build` inside the app folder.
5. Copies the app's `out/` into the root `out/<slug>/`.
6. Restores the original `next.config.*` (so your working tree is
   never left dirty).
7. After all apps are built, writes a small `out/index.html` linking to each.

## Requirements per app

For an app to be picked up automatically it needs to be a **statically
exportable** Next.js app — i.e. no API routes, no server actions, no
`dynamic = 'force-dynamic'` pages, no `cookies()`/`headers()` server reads.
All three current apps satisfy this.

If you ever add an app that needs SSR, you have two options:
- Convert that one app to its own Vercel project (point Root Directory at
  the folder), or
- Promote the whole repo to per-project Vercel deploys.

## Resilience

- The build wrapper sets `typescript.ignoreBuildErrors` and
  `eslint.ignoreDuringBuilds` to `true`, so a stray type error or lint
  warning in one template won't block the deploy.
- If one app fails to build outright (e.g. a syntax error), the script
  logs the failure, skips it, and still deploys the other apps. The
  generated index page only lists apps that built successfully.
- The deploy only fails if **every** app fails.

## Local preview

```bash
node scripts/build-all.mjs
npx serve out   # or any static server
```

Open http://localhost:3000/ → landing page. Click into any app.

## Vercel project setup (one time)

1. Vercel dashboard → **Add New → Project** → import this repo.
2. Leave **Root Directory** as the repo root (do *not* point it at a
   subfolder).
3. Framework Preset: **Other** (Vercel will read framework=null from
   `vercel.json`).
4. Do not override Build / Output commands — `vercel.json` provides them.
5. Deploy.

## Notes

- Folder names with `()` and `+` are allowed. They're slugified into
  ASCII-only URL paths (parentheses dropped, `+` → `-plus-`).
- The script never mutates your committed code. It only writes
  `__next.config.*` and `next.config.mjs` *during* a build inside each app
  folder, then restores everything in a `finally` block — even if the build
  fails halfway.
- Apps with `framer-motion`, `lucide-react`, form libs, etc. all work fine
  under `output: 'export'`. Anything purely client-side is supported.

#!/usr/bin/env node
// Auto-discovers content at the repo root and assembles a single static
// site in ./out for Vercel. Three kinds of things are picked up:
//
//   1. Next.js apps    → any direct child folder with a package.json that
//      depends on "next". Built as static export, mounted at /<slug>/.
//   2. Static folders  → any other direct child folder. Copied as-is to
//      /<slug>/ (skipping node_modules, .git, etc).
//   3. Loose root files → static web assets at the repo root (.html, .css,
//      .js, images, fonts, etc.). Copied to /<file>.
//
// An /index.html landing page listing everything is generated, unless the
// user supplies their own index.html at the repo root (which wins).

import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "out");

const CONFIG_EXTS = ["ts", "mjs", "js", "cjs"];

// Dirs we never enter when copying static folders or scanning the root.
const SKIP_DIRS = new Set([
  "node_modules",
  ".git",
  ".next",
  ".vercel",
  ".turbo",
  ".cache",
  "out",
  "scripts",
  ".claude",
  ".github",
  ".vscode",
  ".idea",
]);

// Build-system / repo-meta files at the repo root that should NOT be
// deployed even though they're "loose files".
const SKIP_ROOT_FILES = new Set([
  "package.json",
  "package-lock.json",
  "yarn.lock",
  "pnpm-lock.yaml",
  "vercel.json",
  ".gitignore",
  ".gitattributes",
  ".npmrc",
  ".nvmrc",
  "DEPLOY.md",
  "README.md",
  "LICENSE",
  "LICENSE.md",
  "tsconfig.json",
  ".env",
  ".env.local",
  ".env.production",
]);

// Extensions we recognise as "static web content" worth shipping when
// they live as loose files at the repo root.
const STATIC_FILE_EXTS = new Set([
  ".html", ".htm",
  ".css",
  ".js", ".mjs",
  ".png", ".jpg", ".jpeg", ".gif", ".svg", ".webp", ".ico", ".bmp", ".avif",
  ".woff", ".woff2", ".ttf", ".otf", ".eot",
  ".pdf", ".txt", ".xml", ".json", ".webmanifest", ".map",
  ".mp4", ".webm", ".mp3", ".wav", ".ogg",
]);

// Folders are assigned generic template-N slugs in sorted (case-insensitive)
// order — see assignSlugs(). Adding a new folder that sorts in the middle
// will shift the numbering of later folders; pin a name explicitly here if
// you need a slug to be stable.
function assignSlugs(folderNames) {
  const sorted = [...folderNames].sort((a, b) =>
    a.toLowerCase().localeCompare(b.toLowerCase()),
  );
  const map = new Map();
  sorted.forEach((name, i) => map.set(name, `template-${i + 1}`));
  return map;
}

function readPkg(dir) {
  const p = path.join(dir, "package.json");
  if (!fs.existsSync(p)) return null;
  try {
    return JSON.parse(fs.readFileSync(p, "utf8"));
  } catch {
    return null;
  }
}

function hasNextDep(pkg) {
  if (!pkg) return false;
  return Boolean(
    (pkg.dependencies && pkg.dependencies.next) ||
      (pkg.devDependencies && pkg.devDependencies.next),
  );
}

function listChildDirs() {
  return fs
    .readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .filter((d) => !d.name.startsWith(".") && !SKIP_DIRS.has(d.name))
    .map((d) => d.name);
}

function discoverNextApps(slugMap) {
  return listChildDirs()
    .map((name) => {
      const dir = path.join(ROOT, name);
      const pkg = readPkg(dir);
      if (!hasNextDep(pkg)) return null;
      return { folder: name, dir, pkg, slug: slugMap.get(name) };
    })
    .filter(Boolean);
}

function discoverStaticFolders(slugMap) {
  return listChildDirs()
    .map((name) => {
      const dir = path.join(ROOT, name);
      const pkg = readPkg(dir);
      if (hasNextDep(pkg)) return null; // handled by Next.js builder
      return { folder: name, dir, slug: slugMap.get(name) };
    })
    .filter(Boolean);
}

function discoverRootStaticFiles() {
  return fs
    .readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isFile())
    .filter((d) => !d.name.startsWith("."))
    .filter((d) => !SKIP_ROOT_FILES.has(d.name))
    .filter((d) => STATIC_FILE_EXTS.has(path.extname(d.name).toLowerCase()))
    .map((d) => ({ name: d.name, path: path.join(ROOT, d.name) }));
}

function findConfig(dir) {
  for (const ext of CONFIG_EXTS) {
    const p = path.join(dir, `next.config.${ext}`);
    if (fs.existsSync(p)) return { path: p, ext };
  }
  return null;
}

function copyDir(src, dest, opts = {}) {
  const skipNames = opts.skipNames || new Set();
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (skipNames.has(entry.name)) continue;
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d, opts);
    else fs.copyFileSync(s, d);
  }
}

function rmrf(p) {
  if (fs.existsSync(p)) fs.rmSync(p, { recursive: true, force: true });
}

function materializeUserConfig(dir, backup) {
  const src = fs.readFileSync(backup, "utf8");
  const ext = path.extname(backup).slice(1);

  if (ext === "ts") {
    let out = src
      .replace(/^\s*import\s+type[^;]*;\s*$/gm, "")
      .replace(/:\s*NextConfig\b/g, "");
    const target = path.join(dir, "__next.config.user.mjs");
    fs.writeFileSync(target, out);
    return path.basename(target);
  }

  if (/\bmodule\.exports\s*=/.test(src) && !/export\s+default/.test(src)) {
    const out = src.replace(/module\.exports\s*=\s*/, "export default ");
    const target = path.join(dir, "__next.config.user.mjs");
    fs.writeFileSync(target, out);
    return path.basename(target);
  }

  return path.basename(backup);
}

function writeWrapper(dir, userImportName, slug) {
  const wrapper = `// AUTO-GENERATED at build time by scripts/build-all.mjs. Do not commit.
import userConfig from ${JSON.stringify("./" + userImportName)};

const resolved =
  typeof userConfig === "function" ? await userConfig() : userConfig;

const merged = {
  ...resolved,
  basePath: ${JSON.stringify("/" + slug)},
  assetPrefix: ${JSON.stringify("/" + slug + "/")},
  output: "export",
  trailingSlash: true,
  images: {
    ...(resolved && resolved.images ? resolved.images : {}),
    unoptimized: true,
  },
  typescript: { ...(resolved && resolved.typescript), ignoreBuildErrors: true },
  eslint: { ...(resolved && resolved.eslint), ignoreDuringBuilds: true },
};

export default merged;
`;
  fs.writeFileSync(path.join(dir, "next.config.mjs"), wrapper);
}

function run(cmd, opts) {
  console.log(`\n$ ${cmd}  (in ${path.relative(ROOT, opts.cwd) || "."})`);
  execSync(cmd, { stdio: "inherit", ...opts });
}

async function buildNextApp(app) {
  const { folder, dir, slug } = app;
  console.log(`\n=== Building Next.js app: ${folder} → /${slug}/ ===`);

  const cfg = findConfig(dir);
  if (!cfg) throw new Error(`no next.config.* found in ${folder}`);

  const backupPath = path.join(dir, `__next.config.backup.${cfg.ext}`);
  const wrapperPath = path.join(dir, "next.config.mjs");
  const userMjsPath = path.join(dir, "__next.config.user.mjs");

  rmrf(backupPath);
  rmrf(userMjsPath);
  if (cfg.ext !== "mjs") rmrf(wrapperPath);

  fs.renameSync(cfg.path, backupPath);

  try {
    const userImport = materializeUserConfig(dir, backupPath);
    writeWrapper(dir, userImport, slug);

    run("npm install --no-audit --no-fund", { cwd: dir });
    run("npx --no-install next build", { cwd: dir });

    const exportDir = path.join(dir, "out");
    if (!fs.existsSync(exportDir)) {
      throw new Error(
        `Expected ${exportDir} after build but it does not exist. ` +
          `The app may have a config override that disables 'output: export'.`,
      );
    }
    const destDir = path.join(OUT, slug);
    rmrf(destDir);
    copyDir(exportDir, destDir);
    console.log(`  → copied to out/${slug}/`);
  } finally {
    rmrf(wrapperPath);
    rmrf(userMjsPath);
    rmrf(path.join(dir, ".next"));
    rmrf(path.join(dir, "out"));
    if (fs.existsSync(backupPath)) fs.renameSync(backupPath, cfg.path);
  }
}

function copyStaticFolder(folder) {
  const { dir, slug } = folder;
  console.log(`\n=== Static folder: ${folder.folder} → /${slug}/ ===`);
  const dest = path.join(OUT, slug);
  rmrf(dest);
  copyDir(dir, dest, { skipNames: SKIP_DIRS });
  console.log(`  → copied to out/${slug}/`);
}

function copyRootFile(file) {
  const dest = path.join(OUT, file.name);
  fs.copyFileSync(file.path, dest);
  console.log(`  → copied ${file.name} to out/${file.name}`);
}

function writeIndex({ nextApps, staticFolders, rootFiles }) {
  // If the user shipped their own index.html at the repo root, it's already
  // been copied into out/ and we must not overwrite it.
  const target = path.join(OUT, "index.html");
  if (fs.existsSync(target)) {
    console.log(
      `\nFound user-provided out/index.html — skipping auto-generated landing page.`,
    );
    return;
  }

  const allEntries = [
    ...nextApps.map((a) => ({
      kind: "Next.js app",
      title: a.pkg.name || a.folder,
      href: `/${a.slug}/`,
      source: a.folder,
    })),
    ...staticFolders.map((s) => ({
      kind: "static folder",
      title: s.folder,
      href: `/${s.slug}/`,
      source: s.folder,
    })),
    ...rootFiles
      .filter((f) => f.name !== "index.html") // already wins above
      .map((f) => ({
        kind: "file",
        title: f.name,
        href: `/${f.name}`,
        source: f.name,
      })),
  ];

  const rows = allEntries
    .map(
      (e) => `        <li>
          <a href="${escape(e.href)}">
            <strong>${escape(e.title)}</strong>
            <span class="path">${escape(e.href)}</span>
          </a>
          <p class="src">${escape(e.kind)} · <code>${escape(e.source)}</code></p>
        </li>`,
    )
    .join("\n");

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Cold-DM templates</title>
  <style>
    :root { color-scheme: light dark; }
    body { font: 16px/1.55 system-ui, sans-serif; max-width: 640px; margin: 4rem auto; padding: 0 1.25rem; }
    h1 { margin: 0 0 .25rem; font-size: 1.5rem; }
    p.lead { color: #666; margin-top: 0; }
    ul { list-style: none; padding: 0; display: grid; gap: .9rem; margin-top: 2rem; }
    li { border: 1px solid #8884; border-radius: 12px; padding: 1rem 1.1rem; }
    li a { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; text-decoration: none; color: inherit; }
    li a:hover strong { text-decoration: underline; }
    li strong { font-size: 1.05rem; }
    .path { font-family: ui-monospace, monospace; color: #888; font-size: .85rem; }
    .src { margin: .4rem 0 0; color: #888; font-size: .82rem; }
    code { font-family: ui-monospace, monospace; }
  </style>
</head>
<body>
  <h1>Cold-DM templates</h1>
  <p class="lead">${allEntries.length} item${allEntries.length === 1 ? "" : "s"} deployed from this repo:</p>
  <ul>
${rows}
  </ul>
</body>
</html>
`;
  fs.writeFileSync(target, html);
}

function escape(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

async function main() {
  rmrf(OUT);
  fs.mkdirSync(OUT, { recursive: true });

  const slugMap = assignSlugs(listChildDirs());
  const nextApps = discoverNextApps(slugMap);
  const staticFolders = discoverStaticFolders(slugMap);
  const rootFiles = discoverRootStaticFiles();

  console.log(`Discovered:`);
  console.log(`  ${nextApps.length} Next.js app(s)`);
  for (const a of nextApps) console.log(`    - ${a.folder}  →  /${a.slug}/`);
  console.log(`  ${staticFolders.length} static folder(s)`);
  for (const s of staticFolders) console.log(`    - ${s.folder}  →  /${s.slug}/`);
  console.log(`  ${rootFiles.length} loose root file(s)`);
  for (const f of rootFiles) console.log(`    - ${f.name}  →  /${f.name}`);

  if (nextApps.length === 0 && staticFolders.length === 0 && rootFiles.length === 0) {
    console.error("Nothing to deploy.");
    process.exit(1);
  }

  // 1. Loose root files first — so user-shipped index.html wins.
  for (const f of rootFiles) copyRootFile(f);

  // 2. Static folders — cheap, no build step.
  for (const s of staticFolders) {
    try {
      copyStaticFolder(s);
    } catch (err) {
      console.error(`\n!!! Static copy failed for ${s.folder}: ${err.message}`);
    }
  }

  // 3. Next.js apps — failures here don't take down the others.
  const failures = [];
  const built = [];
  for (const app of nextApps) {
    try {
      await buildNextApp(app);
      built.push(app);
    } catch (err) {
      console.error(`\n!!! Build failed for ${app.folder}: ${err.message}`);
      failures.push({ app, err });
    }
  }

  writeIndex({ nextApps: built, staticFolders, rootFiles });

  if (nextApps.length > 0 && failures.length === nextApps.length && staticFolders.length === 0 && rootFiles.length === 0) {
    console.error("\nAll Next.js apps failed and nothing else to deploy. Aborting.");
    process.exit(1);
  }

  if (failures.length > 0) {
    console.warn(`\nDeployed ${built.length}/${nextApps.length} Next.js apps. Skipped:`);
    for (const f of failures) console.warn(`  - ${f.app.folder}: ${f.err.message.split("\n")[0]}`);
  }
  console.log(`\nDone. Combined static site is in ./out.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

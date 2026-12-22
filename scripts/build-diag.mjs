// TEMPORARY diagnostic: records what the build state looked like after
// defer-scripts ran, written to public/build-diag.json so it can be fetched
// from the live deployment. Used to find out why Vercel serves HTML without
// the data-defer/loader transform. Safe to delete once diagnosed.
import fs from 'node:fs';
import path from 'node:path';

const NEXT_DIR = path.join(process.cwd(), '.next');
const APP_DIR = path.join(NEXT_DIR, 'server', 'app');
const CSS_DIR = path.join(NEXT_DIR, 'static', 'css');

function walk(dir, out = [], depth = 0) {
  if (!fs.existsSync(dir) || depth > 6) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out, depth + 1);
    else out.push(p);
  }
  return out;
}

// All .html files anywhere under .next (excluding caches)
const allNextFiles = walk(NEXT_DIR).filter(
  (p) => p.endsWith('.html') && !p.includes(`${path.sep}cache${path.sep}`) && !p.includes(`${path.sep}dev${path.sep}`)
);
const htmlInApp = allNextFiles.filter((p) => p.startsWith(APP_DIR + path.sep));

// Directory listing of .next/server (depth 3)
function tree(dir, depth = 0) {
  if (!fs.existsSync(dir) || depth > 3) return [];
  const rows = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    rows.push(`${'  '.repeat(depth)}${e.isDirectory() ? '/' : ''}${e.name}`);
    if (e.isDirectory()) rows.push(...tree(path.join(dir, e.name), depth + 1));
  }
  return rows;
}

const withDefer = [];
const withBody = [];
const samples = [];
for (const f of htmlInApp) {
  const src = fs.readFileSync(f, 'utf8');
  const rel = path.relative(APP_DIR, f);
  if (src.includes('data-defer')) withDefer.push(rel);
  if (src.includes('</body>')) withBody.push(rel);
  if (samples.length < 4) {
    samples.push({
      file: rel,
      bytes: src.length,
      dataDefer: src.includes('data-defer'),
      hasBody: src.includes('</body>'),
      hasLoader: src.includes('querySelectorAll("script[data-defer]")'),
      preloadAsScript: src.includes('rel="preload" as="script"'),
    });
  }
}

let cssFiles = [];
try {
  cssFiles = fs.readdirSync(CSS_DIR);
} catch {}

let nextVersion = 'unknown';
try {
  nextVersion = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), 'node_modules', 'next', 'package.json'), 'utf8')
  ).version;
} catch {}

const report = {
  builtAt: new Date().toISOString(),
  env: {
    VERCEL: process.env.VERCEL || null,
    VERCEL_ENV: process.env.VERCEL_ENV || null,
    VERCEL_GIT_COMMIT_SHA: process.env.VERCEL_GIT_COMMIT_SHA || null,
    CI: process.env.CI || null,
    NODE_ENV: process.env.NODE_ENV || null,
  },
  versions: { nextInstalled: nextVersion, node: process.version },
  nextDir: {
    exists: fs.existsSync(NEXT_DIR),
    serverExists: fs.existsSync(path.join(NEXT_DIR, 'server')),
    appExists: fs.existsSync(APP_DIR),
    serverTree: tree(path.join(NEXT_DIR, 'server')),
    topLevel: fs.existsSync(NEXT_DIR) ? fs.readdirSync(NEXT_DIR) : [],
  },
  html: {
    totalHtmlAnywhere: allNextFiles.length,
    htmlAnywhereSample: allNextFiles.slice(0, 25).map((p) => path.relative(NEXT_DIR, p)),
    inAppDir: htmlInApp.length,
    withDataDefer: withDefer.length,
    withBody: withBody.length,
    samples,
  },
  css: { files: cssFiles, fontsCss: cssFiles.filter((n) => n.startsWith('fonts-')) },
};

fs.mkdirSync(path.join(process.cwd(), 'public'), { recursive: true });
fs.writeFileSync(
  path.join(process.cwd(), 'public', 'build-diag.json'),
  JSON.stringify(report, null, 2)
);
console.log(
  'build-diag:',
  JSON.stringify({ html: report.html, nextDir: { serverTree: report.nextDir.serverTree.slice(0, 40) } })
);

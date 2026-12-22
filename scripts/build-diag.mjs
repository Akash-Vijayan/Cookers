// TEMPORARY diagnostic: records what the build state looked like after
// defer-scripts ran, written to public/build-diag.json so it can be fetched
// from the live deployment. Used to find out why Vercel serves HTML without
// the data-defer/loader transform. Safe to delete once diagnosed.
import fs from 'node:fs';
import path from 'node:path';

const APP_DIR = path.join(process.cwd(), '.next', 'server', 'app');
const CSS_DIR = path.join(process.cwd(), '.next', 'static', 'css');

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const htmlFiles = walk(APP_DIR);
const withDefer = [];
const withBody = [];
const samples = [];
for (const f of htmlFiles) {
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

let pkgNext = 'unknown';
try {
  pkgNext = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf8')).dependencies.next;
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
  versions: { nextInstalled: nextVersion, nextInPackageJson: pkgNext, node: process.version },
  html: {
    total: htmlFiles.length,
    withDataDefer: withDefer.length,
    withBody: withBody.length,
    dataDeferFiles: withDefer.slice(0, 20),
    samples,
  },
  css: { files: cssFiles, fontsCss: cssFiles.filter((n) => n.startsWith('fonts-')) },
};

fs.mkdirSync(path.join(process.cwd(), 'public'), { recursive: true });
fs.writeFileSync(
  path.join(process.cwd(), 'public', 'build-diag.json'),
  JSON.stringify(report, null, 2)
);
console.log('build-diag: wrote public/build-diag.json', JSON.stringify(report.html), JSON.stringify(report.css.fontsCss));

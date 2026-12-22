// TEMPORARY diagnostic: records what the build state looked like after
// defer-scripts ran, written to public/build-diag.json so it can be fetched
// from the live deployment. Used to find out why Vercel serves HTML without
// the data-defer/loader transform. Safe to delete once diagnosed.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const NEXT_DIR = path.join(process.cwd(), '.next');
const APP_DIR = path.join(NEXT_DIR, 'server', 'app');
const CSS_DIR = path.join(NEXT_DIR, 'static', 'css');

function walk(dir, out = [], depth = 0) {
  if (!fs.existsSync(dir) || depth > 8) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out, depth + 1);
    else out.push(p);
  }
  return out;
}

function md5(buf) {
  return crypto.createHash('md5').update(buf).digest('hex');
}

// All .html files anywhere under .next (excluding caches)
const allNextFiles = walk(NEXT_DIR).filter(
  (p) => p.endsWith('.html') && !p.includes(`${path.sep}cache${path.sep}`) && !p.includes(`${path.sep}dev${path.sep}`)
);

// Per-file identity: lets us md5-match against the live response body/etag.
const htmlFiles = allNextFiles.map((f) => {
  const buf = fs.readFileSync(f);
  const src = buf.toString('utf8');
  return {
    file: path.relative(NEXT_DIR, f),
    bytes: buf.length,
    md5: md5(buf),
    dataDefer: src.includes('data-defer'),
    hasBody: src.includes('</body>'),
    preloadAsScript: src.includes('rel="preload" as="script"'),
  };
});

// Directory listing of .next/server + .next/output (depth 3)
function tree(dir, depth = 0) {
  if (!fs.existsSync(dir) || depth > 3) return [];
  const rows = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    rows.push(`${'  '.repeat(depth)}${e.isDirectory() ? '/' : ''}${e.name}`);
    if (e.isDirectory()) rows.push(...tree(path.join(dir, e.name), depth + 1));
  }
  return rows;
}

let cssFiles = [];
try {
  cssFiles = fs.readdirSync(CSS_DIR).map((n) => {
    const buf = fs.readFileSync(path.join(CSS_DIR, n));
    return { name: n, bytes: buf.length, md5: md5(buf), hasUrl: buf.includes('url(') };
  });
} catch {}

const vercelEnvKeys = Object.keys(process.env)
  .filter((k) => k.startsWith('VERCEL') || k === 'CI')
  .sort();

const report = {
  builtAt: new Date().toISOString(),
  env: {
    VERCEL: process.env.VERCEL || null,
    VERCEL_ENV: process.env.VERCEL_ENV || null,
    VERCEL_GIT_COMMIT_SHA: process.env.VERCEL_GIT_COMMIT_SHA || null,
    CI: process.env.CI || null,
    NODE_ENV: process.env.NODE_ENV || null,
    vercelEnvKeys,
  },
  nextDir: {
    exists: fs.existsSync(NEXT_DIR),
    serverExists: fs.existsSync(path.join(NEXT_DIR, 'server')),
    appExists: fs.existsSync(APP_DIR),
    outputExists: fs.existsSync(path.join(NEXT_DIR, 'output')),
    adapterExists: fs.existsSync(path.join(NEXT_DIR, 'adapter')),
    topLevel: fs.existsSync(NEXT_DIR) ? fs.readdirSync(NEXT_DIR) : [],
    serverTree: tree(path.join(NEXT_DIR, 'server')),
    outputTree: tree(path.join(NEXT_DIR, 'output')),
  },
  html: { total: htmlFiles.length, files: htmlFiles },
  css: cssFiles,
};

fs.mkdirSync(path.join(process.cwd(), 'public'), { recursive: true });
fs.writeFileSync(
  path.join(process.cwd(), 'public', 'build-diag.json'),
  JSON.stringify(report, null, 2)
);
console.log(
  'build-diag:',
  JSON.stringify({ total: htmlFiles.length, css: cssFiles.map((c) => c.name), output: report.nextDir.outputExists })
);

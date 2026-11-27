// Crawls dist/ with linkedom and verifies every internal href and static asset
// resolves to an emitted file in dist/. Reports external URLs cleanly.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseHTML } from 'linkedom';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const errors = [];
const externals = new Set();

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}

function checkLocalTarget(file, attrValue) {
  const clean = attrValue.split(/[?#]/)[0];
  if (!clean) return;
  const target = clean.startsWith('/') ? join(DIST, clean) : join(file, '..', clean);
  const candidates = [
    target,
    join(target, 'index.html'),
    target.replace(/[/\\]$/, '') + '.html'
  ];
  if (!candidates.some((c) => existsSync(c))) {
    errors.push(`${relative(DIST, file)}: broken internal reference "${attrValue}"`);
  }
}

const files = walk(DIST);
const idCache = new Map();
function getIds(filePath) {
  if (!idCache.has(filePath)) {
    const { document } = parseHTML(readFileSync(filePath, 'utf8'));
    const ids = new Set();
    for (const el of document.querySelectorAll('[id]')) {
      const id = el.getAttribute('id');
      if (id) ids.add(id);
    }
    idCache.set(filePath, ids);
  }
  return idCache.get(filePath);
}

for (const file of files) {
  const html = readFileSync(file, 'utf8');
  const { document } = parseHTML(html);

  for (const el of document.querySelectorAll('a[href]')) {
    const href = el.getAttribute('href') || '';
    if (!href || href.startsWith('mailto:') || href.startsWith('tel:')) continue;
    if (href.startsWith('#')) {
      const targetId = href.slice(1);
      if (targetId && !getIds(file).has(targetId)) {
        errors.push(`${relative(DIST, file)}: broken same-page anchor "${href}"`);
      }
      continue;
    }
    if (href.startsWith('http://') || href.startsWith('https://')) {
      externals.add(href);
      continue;
    }
    checkLocalTarget(file, href);
  }

  for (const el of document.querySelectorAll('img[src], script[src]')) {
    const src = el.getAttribute('src') || '';
    if (!src || src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) continue;
    checkLocalTarget(file, src);
  }

  const iconLinks = Array.from(
    document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"], link[rel="mask-icon"], link[rel="manifest"], meta[name="msapplication-config"]')
  );
  const faviconTargets = new Set(
    iconLinks
      .filter((el) => ['icon', 'apple-touch-icon', 'mask-icon'].includes(el.getAttribute('rel') || ''))
      .map((el) => (el.getAttribute('href') || '').split(/[?#]/)[0])
  );
  for (const requiredIcon of ['/favicon.svg', '/favicon.ico', '/favicon-32x32.png', '/favicon-16x16.png', '/apple-touch-icon.png', '/safari-pinned-tab.svg']) {
    if (!faviconTargets.has(requiredIcon)) errors.push(`${relative(DIST, file)}: missing icon reference "${requiredIcon}"`);
  }
  for (const el of iconLinks) {
    const href = el.getAttribute('href') || el.getAttribute('content') || '';
    if (!href || href.startsWith('http://') || href.startsWith('https://')) continue;
    checkLocalTarget(file, href);

    if (el.getAttribute('rel') === 'manifest') {
      const manifestPath = join(DIST, href.split(/[?#]/)[0].replace(/^\//, ''));
      try {
        const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
        for (const icon of manifest.icons || []) {
          if (icon.src) checkLocalTarget(file, icon.src);
        }
      } catch {
        errors.push(`${relative(DIST, file)}: invalid web manifest "${href}"`);
      }
    }

    if (el.getAttribute('name') === 'msapplication-config') {
      const configPath = join(DIST, href.split(/[?#]/)[0].replace(/^\//, ''));
      try {
        const config = readFileSync(configPath, 'utf8');
        for (const [, src] of config.matchAll(/<[^>]+src=["']([^"']+)["'][^>]*>/gi)) {
          checkLocalTarget(file, src);
        }
      } catch {
        errors.push(`${relative(DIST, file)}: invalid browser config "${href}"`);
      }
    }
  }
}

if (errors.length) {
  console.error('\n✖ Broken internal links/assets:');
  for (const e of errors.slice(0, 50)) console.error('  -', e);
  process.exit(1);
}

console.log(`✓ Internal links & local assets validated across ${files.length} HTML files (${externals.size} unique external URLs found).`);
for (const u of externals) console.log('  -', u);

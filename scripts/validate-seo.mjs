// Post-build DOM validation using linkedom: checks canonicals, titles,
// descriptions, <html lang>, reciprocal hreflang alternates, JSON-LD syntax,
// no placeholder domains, and sitemap/robots existence.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DOMParser, parseHTML } from 'linkedom';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const CANONICAL_ORIGIN = 'https://bharosascheme.online';

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) out.push(...walk(p));
    else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}

const errors = [];
const titles = new Map();
const descriptions = new Map();
const pageMap = new Map(); // canonical URL -> parsed metadata

for (const file of walk(DIST)) {
  const rel = relative(DIST, file).replace(/\\/g, '/');
  const html = readFileSync(file, 'utf8');
  const { document } = parseHTML(html);

  const lang = document.documentElement?.getAttribute('lang');
  if (lang !== 'bn-IN' && lang !== 'en-IN') {
    errors.push(`${rel}: invalid or missing <html lang> ("${lang}")`);
  }

  const title = document.querySelector('title')?.textContent?.trim() ?? '';
  if (!title) {
    errors.push(`${rel}: missing <title>`);
  } else if (titles.has(title)) {
    errors.push(`${rel}: duplicate <title> "${title}" (also in ${titles.get(title)})`);
  } else {
    titles.set(title, rel);
  }

  const desc = document.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() ?? '';
  if (!desc) {
    errors.push(`${rel}: missing meta description`);
  } else {
    if (desc.length < 45 || desc.length > 220) {
      errors.push(`${rel}: meta description length (${desc.length}) outside 45..220 chars`);
    }
    if (!/noindex/i.test(document.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '')) {
      if (descriptions.has(desc)) {
        errors.push(`${rel}: duplicate meta description (also in ${descriptions.get(desc)})`);
      } else {
        descriptions.set(desc, rel);
      }
    }
  }

  const h1Count = document.querySelectorAll('h1').length;
  if (h1Count !== 1) {
    errors.push(`${rel}: expected 1 <h1>, found ${h1Count}`);
  }
  if (title.length < 15 || title.length > 72) {
    errors.push(`${rel}: <title> length (${title.length}) outside 15..72 chars ("${title}")`);
  }
  if (document.querySelector('h3') && !document.querySelector('h2')) {
    errors.push(`${rel}: found <h3> without preceding <h2>`);
  }
  const missingAltImgs = Array.from(document.querySelectorAll('img')).filter(
    (img) => img.getAttribute('alt') === null
  ).length;
  if (missingAltImgs > 0) {
    errors.push(`${rel}: ${missingAltImgs} <img> element(s) missing alt attribute`);
  }

  const robots = document.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '';
  const isNoindex = /noindex/i.test(robots);

  const canonicals = Array.from(document.querySelectorAll('link[rel="canonical"]')).map((el) =>
    el.getAttribute('href')
  );

  if (isNoindex) {
    if (canonicals.length > 0) {
      errors.push(`${rel}: noindex page should not emit canonical`);
    }
  } else {
    if (canonicals.length !== 1) {
      errors.push(`${rel}: expected 1 canonical tag, found ${canonicals.length}`);
    } else if (!canonicals[0]?.startsWith(CANONICAL_ORIGIN)) {
      errors.push(`${rel}: canonical "${canonicals[0]}" does not start with ${CANONICAL_ORIGIN}`);
    }

    const alternates = Array.from(document.querySelectorAll('link[rel="alternate"][hreflang]')).map((el) => ({
      hreflang: el.getAttribute('hreflang'),
      href: el.getAttribute('href')
    }));
    const hasBn = alternates.some((a) => a.hreflang === 'bn-IN');
    const hasXDefault = alternates.some((a) => a.hreflang === 'x-default');
    if (!hasBn || !hasXDefault) {
      errors.push(`${rel}: missing bn-IN or x-default hreflang alternate`);
    }
    if (canonicals[0]) {
      pageMap.set(canonicals[0], { rel, alternates });
    }
    const ogTitle = document.querySelector('meta[property="og:title"]')?.getAttribute('content')?.trim() ?? '';
    const ogDesc = document.querySelector('meta[property="og:description"]')?.getAttribute('content')?.trim() ?? '';
    const ogImg = document.querySelector('meta[property="og:image"]')?.getAttribute('content')?.trim() ?? '';
    const twCard = document.querySelector('meta[name="twitter:card"]')?.getAttribute('content')?.trim() ?? '';
    if (!ogTitle || !ogDesc || !ogImg || !twCard) {
      errors.push(`${rel}: missing OpenGraph or Twitter card meta tags`);
    }
  }

  const collectNodes = (obj) => {
    if (!obj || typeof obj !== 'object') return [];
    if (Array.isArray(obj['@graph'])) return obj['@graph'];
    return [obj];
  };

  let articleNodeCount = 0;
  for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const parsed = JSON.parse(script.textContent || '');
      for (const node of collectNodes(parsed)) {
        if (node && node['@type'] === 'Article') {
          articleNodeCount += 1;
          for (const reqField of ['headline', 'image', 'datePublished', 'dateModified', 'author', 'publisher']) {
            if (!node[reqField]) {
              errors.push(`${rel}: Article JSON-LD missing "${reqField}"`);
            }
          }
        }
      }
    } catch (err) {
      errors.push(`${rel}: invalid JSON-LD (${String(err)})`);
    }
  }
  if (articleNodeCount > 1) {
    errors.push(`${rel}: duplicate Article JSON-LD blocks (${articleNodeCount})`);
  }

  if (/localhost|example\.com|your-domain|1970-01-01|pemerintah/i.test(html)) {
    errors.push(`${rel}: placeholder or invalid string leaked in output`);
  }
}

// Verify reciprocal hreflang pairs across built pages
for (const [url, info] of pageMap.entries()) {
  for (const alt of info.alternates) {
    if (!alt.href) continue;
    const target = pageMap.get(alt.href);
    if (!target) {
      errors.push(`${info.rel}: hreflang target ${alt.href} not built as indexable page`);
      continue;
    }
    const pointsBack = target.alternates.some((t) => t.href === url);
    if (!pointsBack) {
      errors.push(`${info.rel}: hreflang to ${alt.href} is not reciprocal`);
    }
  }
}

if (!existsSync(join(DIST, 'robots.txt')) || !statSync(join(DIST, 'robots.txt')).isFile()) {
  errors.push('dist/robots.txt missing');
}
for (const indexFile of ['sitemap-index.xml', 'sitemap.xml']) {
  const indexPath = join(DIST, indexFile);
  if (!existsSync(indexPath) || !statSync(indexPath).isFile()) {
    errors.push(`dist/${indexFile} missing or not a file`);
  } else {
    const idxXml = readFileSync(indexPath, 'utf8');
    if (!idxXml.includes(`<loc>${CANONICAL_ORIGIN}/sitemap-0.xml</loc>`)) {
      errors.push(`dist/${indexFile} does not point to ${CANONICAL_ORIGIN}/sitemap-0.xml`);
    }
  }
}
const sitemapPath = join(DIST, 'sitemap-0.xml');
if (!existsSync(sitemapPath) || !statSync(sitemapPath).isFile()) {
  errors.push('dist/sitemap-0.xml missing or not a file');
} else {
  const sm = readFileSync(sitemapPath, 'utf8');
  const sitemap = new DOMParser().parseFromString(sm, 'text/xml');
  const seen = new Set();
  for (const entry of sitemap.getElementsByTagName('url')) {
    const location = entry.querySelector('loc')?.textContent;
    const page = pageMap.get(location);
    if (!page || seen.has(location)) {
      errors.push(`Unexpected or duplicate sitemap URL: ${location}`);
      continue;
    }
    seen.add(location);
    const links = Array.from(entry.getElementsByTagName('xhtml:link'));
    for (const alternate of page.alternates) {
      if (!links.some((link) => link.getAttribute('hreflang') === alternate.hreflang && link.getAttribute('href') === alternate.href)) {
        errors.push(`Sitemap alternate missing: ${location} -> ${alternate.href}`);
      }
    }
  }
  for (const location of pageMap.keys()) {
    if (!seen.has(location)) errors.push(`Canonical page missing from sitemap: ${location}`);
  }
  if (/\/404|\/500|\/draft\/|\/_previews\//.test(sm)) {
    errors.push('dist/sitemap-0.xml contains excluded error/draft route');
  }
  if (!/<lastmod>\d{4}-\d{2}-\d{2}/.test(sm)) {
    errors.push('dist/sitemap-0.xml missing meaningful <lastmod> date');
  }
}
for (const errFile of ['404.html', '500.html']) {
  const errPath = join(DIST, errFile);
  if (!existsSync(errPath)) {
    errors.push(`dist/${errFile} missing`);
  } else {
    const errHtml = readFileSync(errPath, 'utf8');
    if (/\/_astro\/|data-astro-/i.test(errHtml)) {
      errors.push(`dist/${errFile} must not reference _astro bundles or Astro runtime attributes`);
    }
  }
}

const headersPath = join(DIST, '_headers');
if (!existsSync(headersPath)) {
  errors.push('dist/_headers missing');
} else {
  const headersTxt = readFileSync(headersPath, 'utf8');
  if (!/https:\/\/bharosascheme-online\.pages\.dev\/\*\s+X-Robots-Tag:\s*noindex/i.test(headersTxt)) {
    errors.push('dist/_headers missing X-Robots-Tag: noindex rule for https://bharosascheme-online.pages.dev/*');
  }
  const globalBlock = headersTxt.split(/\r?\n\s*\r?\n/)[0] ?? '';
  if (/X-Robots-Tag/i.test(globalBlock)) {
    errors.push('dist/_headers must not set X-Robots-Tag in the global /* block');
  }
}

if (errors.length) {
  console.error('\n✖ SEO validation failed:');
  for (const e of errors) console.error('  -', e);
  process.exit(1);
}

console.log(`✓ SEO & hreflang validated across ${titles.size} pages (${pageMap.size} indexable)`);

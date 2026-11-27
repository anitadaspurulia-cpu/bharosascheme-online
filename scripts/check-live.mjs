import { parseHTML } from 'linkedom';

const origin = 'https://bharosascheme.online';
const errors = [];

async function verify(label, check) {
  try {
    await check();
    console.log(`✓ ${label}`);
  } catch (error) {
    const reason = error.cause?.code ?? error.message;
    errors.push(`${label} (${reason})`);
  }
}

async function fetchPage(url, expectedStatus = 200, redirect = 'error') {
  const response = await fetch(url, { redirect, signal: AbortSignal.timeout(12000) });
  if (response.status !== expectedStatus) {
    throw new Error(`expected HTTP ${expectedStatus}, got ${response.status}`);
  }
  return response;
}

const pages = [
  ['/', 'bn-IN'],
  ['/en/', 'en-IN'],
  ['/eligibility/', 'bn-IN'],
  ['/en/eligibility/', 'en-IN'],
  ['/contact/', 'bn-IN'],
  ['/en/privacy/', 'en-IN']
];

await Promise.all([
  ...pages.map(([path, language]) => verify(`Canonical HTML ${path}`, async () => {
    const url = new URL(path, origin).href;
    const response = await fetchPage(url);
    const { document } = parseHTML(await response.text());
    const canonicals = document.querySelectorAll('link[rel="canonical"]');
    if (document.documentElement.lang !== language || canonicals.length !== 1 || canonicals[0].href !== url) {
      throw new Error('unexpected language or canonical');
    }
  })),
  ...['http://bharosascheme.online/', 'https://www.bharosascheme.online/'].map((url) =>
    verify(`Redirect ${url}`, async () => {
      const initial = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(12000) });
      if (![301, 308].includes(initial.status)) {
        throw new Error(`expected a permanent redirect, got HTTP ${initial.status}`);
      }
      const response = await fetchPage(url, 200, 'follow');
      if (!response.redirected || response.url !== `${origin}/`) {
        throw new Error('expected a redirect to the HTTPS apex');
      }
    })
  ),
  verify('robots.txt and bilingual sitemap', async () => {
    const robots = await fetchPage(`${origin}/robots.txt`);
    if (!(await robots.text()).includes(`Sitemap: ${origin}/sitemap-index.xml`)) {
      throw new Error('missing canonical sitemap declaration');
    }

    const sitemapIndex = await fetchPage(`${origin}/sitemap-index.xml`);
    const locations = [...(await sitemapIndex.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
    if (!locations.length || locations.some((location) => new URL(location).origin !== origin)) {
      throw new Error('missing canonical sitemap entries');
    }
    const sitemaps = await Promise.all(locations.map(async (location) => (await fetchPage(location)).text()));
    if (!pages.every(([path]) => sitemaps.some((body) => body.includes(`<loc>${origin}${path}</loc>`)))) {
      throw new Error('one or more tested routes are absent from the sitemap');
    }
  }),
  verify('Favicon SVG', async () => {
    const favicon = await fetchPage(`${origin}/favicon.svg`);
    if (!favicon.headers.get('content-type')?.includes('image/svg+xml') || !/^\s*<svg\b/.test(await favicon.text())) {
      throw new Error('expected an SVG image');
    }
  }),
  verify('Missing path returns HTTP 404', async () => {
    const response = await fetchPage(`${origin}/__launch-check-missing-page__/`, 404);
    const { document } = parseHTML(await response.text());
    if (!document.querySelector('meta[name="robots"]')?.getAttribute('content')?.includes('noindex')) {
      throw new Error('branded error page or its noindex directive is missing');
    }
  }),
  ...(process.argv.includes('--adsense') ? [
    verify('Published Google ads.txt entry', async () => {
      const response = await fetchPage(`${origin}/ads.txt`);
      if (!/^google\.com,\s*pub-\d{16},\s*DIRECT,\s*f08c47fec0942fa0\s*$/m.test(await response.text())) {
        throw new Error('missing direct Google publisher entry');
      }
    })
  ] : [])
]);

for (const error of errors) console.error(`✖ ${error}`);
if (errors.length) process.exitCode = 1;

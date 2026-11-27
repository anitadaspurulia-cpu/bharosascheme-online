import type { APIRoute, GetStaticPaths } from 'astro';
import { POLICY_EFFECTIVE_DATE, SITE } from '@/config/site';
import { TRANSLATED_PATHS } from '@/i18n/ui';

export const getStaticPaths: GetStaticPaths = () =>
  ['sitemap', 'sitemap-index', 'sitemap-0'].map((sitemap) => ({ params: { sitemap } }));

const namespace = 'http://www.sitemaps.org/schemas/sitemap/0.9';
const policyPages = new Set(['/about/', '/privacy/', '/terms/', '/disclaimer/', '/editorial-policy/']);

export const GET: APIRoute = ({ params }) => {
  const origin = SITE.url;
  let xml: string;
  if (params.sitemap === 'sitemap-0') {
    const entries = Object.entries(TRANSLATED_PATHS).flatMap(([bn, en]) => {
      const alternates = [['bn-IN', bn], ['en-IN', en], ['x-default', bn]]
        .map(([locale, page]) => `<xhtml:link rel="alternate" hreflang="${locale}" href="${origin}${page}"/>`).join('');
      const lastmod = policyPages.has(bn) ? `<lastmod>${POLICY_EFFECTIVE_DATE}</lastmod>` : '';
      return [bn, en].map((page) => `<url><loc>${origin}${page}</loc>${lastmod}${alternates}</url>`);
    });
    xml = `<urlset xmlns="${namespace}" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.join('\n')}</urlset>`;
  } else {
    xml = `<sitemapindex xmlns="${namespace}"><sitemap><loc>${origin}/sitemap-0.xml</loc></sitemap></sitemapindex>`;
  }
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${xml}\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};

import { existsSync } from 'node:fs';
import type { APIRoute, GetStaticPaths } from 'astro';
import { SITE } from '@/config/site';

const hasStaticAdsTxt = existsSync(new URL('../../public/ads.txt', import.meta.url));

export const getStaticPaths = (() =>
  !hasStaticAdsTxt && SITE.adsense.adsTxtLine ? [{ params: { adInventory: 'ads' } }] : []
) satisfies GetStaticPaths;

export const GET: APIRoute = () => new Response(`${SITE.adsense.adsTxtLine}\n`, {
  headers: { 'Content-Type': 'text/plain; charset=utf-8' }
});

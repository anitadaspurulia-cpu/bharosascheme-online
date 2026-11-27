import type { APIRoute, GetStaticPaths } from 'astro';
import { SITE } from '@/config/site';

export const getStaticPaths = (() =>
  SITE.adsense.adsTxtLine ? [{ params: { adInventory: 'ads' } }] : []
) satisfies GetStaticPaths;

export const GET: APIRoute = () => new Response(`${SITE.adsense.adsTxtLine}\n`, {
  headers: { 'Content-Type': 'text/plain; charset=utf-8' }
});

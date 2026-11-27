# DEPLOYMENT.md

## Recommended static host

**Cloudflare Pages** (recommended for India/West Bengal edge latency, zero-cost static hosting, automatic TLS, `public/_headers` support, and instant deploy rollback). Alternatives: Netlify or Vercel static deploy.

## Build configuration

- Build command: `npm run build` (runs `astro check`, `astro build`, `validate-scheme.mjs`, `validate-seo.mjs`, and `check-links.mjs`)
- Output directory: `dist`
- Node version: `>= 20.11.0` (tested on Node 24.20.0)

## Domain, DNS, and HTTPS

- Canonical hostname: `https://bharosascheme.online` (non-www).
- Configure apex DNS (`A`/`AAAA` or CNAME flattening per host).
- Configure `www.bharosascheme.online` -> `https://bharosascheme.online` HTTP 301 redirect at the edge/host.
- Enforce HTTPS (`Always Use HTTPS`, HSTS preconfigured in `public/_headers`).
- Upload the contents of `dist/` to the existing host once its project is available. From the repository, run `npm.cmd run check:live` after DNS and TLS are in place. It checks canonical redirects, Bengali and English pages, robots and sitemap responses, the favicon, and a real 404.
- In Google Search Console, verify the Domain property with a DNS TXT record, or verify the HTTPS URL-prefix property with `PUBLIC_GSC_VERIFICATION`. Submit `sitemap-index.xml` and use URL Inspection on `/eligibility/` and `/en/eligibility/`.
- Verify the contact mailbox in its mail service and confirm inbound delivery. The public contact page can use email directly.

## Security and cache headers

Configured in `public/_headers`:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Resource-Policy: same-origin`
- `Content-Security-Policy-Report-Only` ready to promote to `Content-Security-Policy` after owner verifies any future AdSense/analytics domains.

## Error pages and known static hosting behavior

- **404**: `dist/404.html` is served natively by Cloudflare Pages / Netlify / Vercel with HTTP `404` status.
- **500**: `public/500.html` (`noindex`, standalone HTML without `_astro` runtime dependencies) deploys to `dist/500.html` as a branded fallback reference, **but static hosts cannot guarantee serving a custom static `500` page with an HTTP 500 status code** when an upstream CDN error occurs. If an HTTP-level custom 500 is mandatory, an edge Worker or SSR adapter would be required.

## Optional environment variables

| Variable | Behavior when empty | Enable only when |
|---|---|---|
| `PUBLIC_CONTACT_EMAIL` | Uses `contact@bharosascheme.online` | Set if the verified mailbox differs |
| `PUBLIC_CONTACT_ENDPOINT` | Contact page offers to open the visitor's email app | Owner supplies the real form endpoint |
| `PUBLIC_PLAUSIBLE_DOMAIN` | Analytics script omitted | Owner configures domain |
| `ADSENSE_ADS_TXT_LINE` | No `/ads.txt` is published | Copy the direct Google entry from the owner’s AdSense account |
| `PUBLIC_ADSENSE_CLIENT` | No publisher ID is emitted | Owner supplies the matching `ca-pub-…` ID |
| `PUBLIC_ADSENSE_DATES_SLOT` | No ad unit is emitted | Owner supplies the responsive display ad unit ID |
| `ADSENSE_SERVING_ENABLED` | Ad markup and scripts are omitted | Set to `true` when AdSense shows **Ready** and applicable consent is configured |
| `PUBLIC_GSC_VERIFICATION` | Verification meta omitted | Owner creates Search Console property |
| `PUBLIC_BING_VERIFICATION` | Verification meta omitted | Owner creates Bing Webmaster property |

## AdSense review and first placement

1. Add `bharosascheme.online` in AdSense. Provide `ADSENSE_ADS_TXT_LINE`, rebuild and deploy. You can also set the account-provided `PUBLIC_ADSENSE_CLIENT` to verify ownership using the homepage meta tag. Both methods work with ad serving off. `npm.cmd run check:live -- --adsense` also checks the public file.
2. Request review from the AdSense Sites dashboard. Configure the applicable Google-certified consent message under **Privacy & messaging** for personalized ads in the EEA, UK, or Switzerland. Publish the message, select the ad technology providers you use and review both privacy pages against your actual vendor settings.
3. After the site shows **Ready**, enter the publisher and ad unit IDs and enable serving. The manual in-article placement appears only in the Bengali and English Dates guides. Keep Auto ads disabled to retain that placement.
4. On the deployed guides, verify the labelled slot and mobile layout with and without a filled ad. With Google’s published consent message, use `/en/dates/?fc=alwaysshow&fctype=gdpr` to check that a reader can decline, manage options and reopen Privacy and cookie settings. Keep tool and error pages free of advertising.

## Rollback

- Code rollback: `git revert` or checkout tagged commit (`git tag`) and rebuild.
- Host rollback: promote previous build deployment inside Cloudflare Pages / Netlify dashboard.

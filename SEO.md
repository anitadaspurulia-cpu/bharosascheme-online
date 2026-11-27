# SEO.md

## Hostname and canonicals

- Canonical hostname: `https://bharosascheme.online` (HTTPS, non-www, trailing slashes enforced).
- Every indexable page emits one self-referencing `<link rel="canonical">`. English pages canonicalize to `/en/...`, never to Bengali pages.
- `noindex` error pages (`public/404.html`, `public/500.html`) omit `<link rel="canonical">`, `hreflang` links, Schema.org `@graph` markup, and `_astro` bundle references, carrying `<meta name="robots" content="noindex, nofollow" />`.

## Reciprocal hreflang

Every bilingual route in `TRANSLATED_PATHS` emits:
- `<link rel="alternate" hreflang="bn-IN" href="https://bharosascheme.online/..." />`
- `<link rel="alternate" hreflang="en-IN" href="https://bharosascheme.online/en/..." />`
- `<link rel="alternate" hreflang="x-default" href="https://bharosascheme.online/..." />`

`scripts/validate-seo.mjs` parses every HTML file in `dist/` with `linkedom` and fails the build if any `hreflang` target does not exist or lacks a reciprocal return link.

## Titles, descriptions, and search intent

- `<title>` tags are kept concise (`15..72` chars rendered, using smart suffixing in `src/components/SEO.astro`) so primary Bengali & English search terms remain untruncated in mobile and desktop SERPs.
- Meta descriptions are unique, action-focused, and validated (`45..220` chars), paired with OpenGraph (`og:title`, `og:description`, `og:image`, `og:image:alt`) and Twitter summary-large-image tags.
- Heading hierarchy maintains a single `<h1>` per page, semantic question-and-topic `<h2>` banners, and internal `#hash` anchor verification via `scripts/check-links.mjs`.
- No `<meta name="keywords">`; topic keywords are supplied solely inside structured Article JSON-LD.
- No IP or `Accept-Language` forced redirects; users switch via `LanguageSwitcher.astro`.

## Structured data (`@graph`)

- `src/utils/seo.ts` (`buildPageGraph`) emits an `@id`-linked Schema.org `@graph` on every indexable page:
  - `Organization` (`#organization`, with `512x512` `ImageObject` logo, non-government identity)
  - `WebSite` (`#website`, linked to publisher)
  - `WebPage` (`#webpage`, with `SpeakableSpecification` targeting `h1` and `.lede`)
  - `Article` (`#article` on `type="article"` pages, including `headline`, `image`, `datePublished`, `dateModified`, `author`, `publisher`, `about`, and `keywords`)
- `BreadcrumbList` on subpages via `Breadcrumbs.astro`.
- `FAQPage` on `/faq/` as well as pillar guides rendering matching visible `<details>` FAQ accordions via `FAQ.astro`.
- `WebApplication` on all 6 interactive tool routes; `CollectionPage` on `/tools/` & `/en/tools/`.
- Never emit `GovernmentOrganization`, fake ratings/reviews, or invented author credentials.

## Sitemap, robots.txt, and webmaster verification

- Static XML endpoints serve the same bilingual route manifest in development and production. Both `/sitemap-index.xml` and `/sitemap.xml` point to `/sitemap-0.xml`. Only canonical, indexable routes appear. The reader directories live at `/sitemap/` and `/en/sitemap/`. Policy URLs carry their effective date. Other URLs omit a modification date unless one is maintained for that page.
- `public/robots.txt` allows crawling and points to `https://bharosascheme.online/sitemap-index.xml`.
- `PUBLIC_GSC_VERIFICATION` and `PUBLIC_BING_VERIFICATION` remain blank until supplied by the owner.

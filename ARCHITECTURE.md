# ARCHITECTURE.md

## Stack

- **Astro 5** (`output: 'static'`, `trailingSlash: 'always'`, `format: 'directory'`)
- **TypeScript** (`strict` mode + `verbatimModuleSyntax`)
- **Plain CSS with custom properties** in `src/styles/global.css` (provisional tokens pending visual approval)
- **Minimal vanilla JavaScript** inside scoped tool/menu `<script>` blocks (no client UI framework)
- **Build-time validation** via Node + `linkedom` DOM parsing (`scripts/validate-scheme.mjs`, `scripts/validate-seo.mjs`, `scripts/check-links.mjs`)

## Why plain CSS and vanilla scripts?

- Content-first informational architecture (~20 bilingual routes + 3 focused tools) needs minimal runtime overhead, low CLS, and fast mobile loading across West Bengal mobile networks.
- Keeping styles token-driven and components modular makes updating the approved design straightforward once one of the three design previews is selected.

## Directory layout

```
src/
  components/          Reusable UI components (Header, Footer, SEO, Breadcrumbs, Notice, FAQ, AdSlot)
  components/tools/    Browser-only tools (EligibilityChecker, BenefitCalculator, DocumentChecklist)
  config/site.ts       Site-level URL, optional env integrations, publisher metadata
  data/scheme.ts       Centralized typed scheme data + SOURCE_REGISTER + updates + FAQs
  i18n/ui.ts           Bengali/English UI strings, date/digit formatters, TRANSLATED_PATHS
  layouts/BaseLayout.astro
  pages/               Bengali routes (default locale, root)
  pages/en/            English mirror routes (/en/)
  styles/global.css    Design tokens & base typography/table/prose styles
  utils/seo.ts         JSON-LD escaping helpers
public/
  brand/               Original SVG logo assets
  og/                  Open Graph social sharing images (1200x630)
  _headers             Static security and caching headers (Cloudflare Pages / Netlify)
  robots.txt           Crawl rules + sitemap-index.xml reference
  site.webmanifest     Web manifest
scripts/
  validate-scheme.mjs  Verifies sourceRefs, dates, and forbidden placeholders
  validate-seo.mjs     DOM check across dist/ for canonicals, titles, lang, JSON-LD, reciprocal hreflang
  check-links.mjs      DOM check for internal hrefs, images, icons, and manifest paths
  validate-build.mjs   Runs all post-build checks
```

## Conventions

- Path alias `@/*` maps to `src/*`.
- Every indexable page renders via `BaseLayout` with `bnPath` and `hasEnglish: true` matching `TRANSLATED_PATHS`.
- Error pages (`public/404.html`, `public/500.html`) are pure self-contained HTML without `_astro` script/style bundles, set `noindex`, and omit canonicals/hreflang/sitemap inclusion.
- Tools never transmit user input off-device (`document.cookie` untouched; `DocumentChecklist` uses versioned `localStorage` key `bharosa.chk.v1` only).
- JSON-LD scripts serialize through `safeJsonLd()` to prevent unescaped `<`, `>`, or `&` characters.

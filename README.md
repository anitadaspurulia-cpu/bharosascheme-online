# BharosaScheme.online

Independent, Bengali-first informational website covering West Bengal's Bharosa Scheme (`ভরসা কর্মসূচি` / `ভরসা প্রকল্প`), built with Astro 5 and TypeScript. Static build with no backend, no database, and no user tracking.

## Requirements

- Node.js >= 20.11.0 (tested on v24.20.0)
- npm >= 10 (on Windows PowerShell with restricted execution policy, use `npm.cmd`)

## Setup & Commands

```bash
cp .env.example .env       # keep optional integrations blank unless genuinely configured
npm install                # or npm.cmd install
npm run dev                # http://localhost:4321
npm run check              # Astro + TypeScript checks
npm run lint               # ESLint across .ts, .astro, .mjs
npm run build              # astro check -> astro build -> scheme/SEO/link validators
npm run preview            # serve dist/ locally
```

The dev server warms the homepages and compiles other routes on demand. Section links jump immediately and internal page links can be prefetched on hover or focus. For a local speed check, build once and run `npm.cmd run preview -- --port 4322` to serve the production files.

## Single Source of Truth for Scheme Facts

Edit `src/data/scheme.ts` to update scheme rules, status badges, amounts, dates, official URLs, updates, FAQs, or citations (`SOURCE_REGISTER`). Build validation (`scripts/validate-scheme.mjs`) verifies all references before build completion.

## Documentation Map

| File | Purpose |
|---|---|
| `AGENTS.md` | Agent and contributor rules |
| `PROJECT.md` | Project objectives, non-goals, constraints |
| `ARCHITECTURE.md` | Stack, layout, conventions |
| `DESIGN.md` | Design system tokens (provisional until owner preview sign-off) |
| `SEO.md` | Canonical, hreflang, sitemap, and structured data rules |
| `CONTENT.md` | Bengali-first voice and editorial verification standards |
| `RESEARCH.md` | Primary source audit, competitor gaps, and search intent |
| `CHECKLIST.md` | Pre-commit and pre-launch checklists |
| `DEPLOYMENT.md` | Static hosting, DNS, security headers, limitations |
| `CHANGELOG.md` | Chronological change record |
| `PROGRESS.md` | Live project recovery and milestone status |

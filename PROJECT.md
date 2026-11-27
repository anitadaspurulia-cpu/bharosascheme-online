# PROJECT.md

## Objective

A single-topic, Bengali-first informational website about West Bengal's Bharosa Scheme (`ভরসা কর্মসূচি` / `ভরসা প্রকল্প`), built at `https://bharosascheme.online`. Its purpose is to provide accurate, source-verified, non-sensational information to West Bengal residents in a fast, accessible, independent reference format maintainable by a single owner.

## Success criteria

- Clear distinction between **Bharosa Scheme (Bhorosha Karmasuchi)**, **Banglar Yuva Sathi**, and **Yuvashakti / Yuva Shakti Bharosa Card** proposals.
- Every factual claim carries an explicit verification state (`confirmed`, `announced`, `proposed`, `pending`, or `superseded`), a genuine review date, and traceable source references in `src/data/scheme.ts`.
- Bengali reading experience is comfortable across `320px–1920px` viewports, with clean conjugate rendering and zero horizontal overflow.
- All three client-side tools (Eligibility Checker, Benefit Calculator, Document Checklist) run completely in the browser with zero PII transmission.
- Full bilingual parity (`/`) in Bengali (`bn-IN`) and (`/en/`) in English (`en-IN`), with reciprocal `hreflang` and self-canonicals.
- Build passes `astro check`, ESLint, `astro build`, and DOM/link/scheme validation scripts; Lighthouse mobile targets ≥ 95 where practical.

## Non-goals

- Not an official West Bengal government portal; never implies affiliation, endorsement, or government operation.
- Not an application portal or Aadhaar/OTP/bank-credential collector.
- Not a clickbait news blog or AdSense-first doorway site.
- No invented facts, dates, portal URLs, team bios, or placeholder credentials.

## Constraints

- Static Astro 5 + TypeScript strict build; no backend or database.
- Bengali (`bn-IN`) is primary; English (`/en/`, `en-IN`) is a complete, natural mirror.
- Optional AdSense, analytics, contact endpoints, and search-console meta tags stay disabled until genuine owner configuration is provided.

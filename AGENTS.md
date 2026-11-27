# AGENTS.md — Instructions for coding and editorial agents

**Read this first.** Before modifying anything in this repository:

1. Read `PROJECT.md`, `ARCHITECTURE.md`, `DESIGN.md`, `SEO.md`, `CONTENT.md`, `RESEARCH.md`, and `PROGRESS.md`.
2. Inspect `src/data/scheme.ts` — this is the single source of truth for all scheme facts, dates, amounts, exclusions, and source references. Never hardcode scheme facts elsewhere.
3. Do NOT finalize `DESIGN.md` or replace provisional design tokens until the project owner explicitly approves one of the three desktop/mobile design previews.
4. Run `npm run check`, `npm run lint`, and `npm run build` after changes (on Windows PowerShell where `.ps1` scripts are restricted, invoke `npm.cmd run ...`).
5. Update `CHANGELOG.md` and `PROGRESS.md` for user-visible milestones.

## Non-negotiable rules

- **No unverified scheme facts.** Every factual field carries a `status` (`confirmed | announced | proposed | pending | superseded`), `lastReviewed` (`YYYY-MM-DD`), and valid `sourceRefs` keys from `SOURCE_REGISTER`.
- **Never conflate schemes.** Keep **Bharosa Scheme (Bhorosha Karmasuchi)**, **Banglar Yuva Sathi**, and **Yuvashakti / Bharosa Card** clearly distinguished.
- **No fabricated sources, URLs, credentials, or review dates.**
- **No fake government affiliation.** Never imply BharosaScheme.online is official or endorsed by the Government of West Bengal.
- **No user tracking or PII collection in tools.** Tools run strictly client-side; `DocumentChecklist` uses only `localStorage` (`bharosa.chk.v1`) and never transmits data.
- **No unconfigured third-party embeds.** Contact endpoint, AdSense, Plausible, and search console tags remain disabled while env variables are empty.
- **Preserve original orientation transcripts.** Do not overwrite or delete `START_HERE.md`, `MASTER_SPEC.md`, `PREVIOUS_DELIVERY.md`, or `PREVIOUS_AUDIT.md`.

## Quick reference

- Add or edit scheme facts -> `src/data/scheme.ts` (`SOURCE_REGISTER` + `scheme` + `UPDATES` + `FAQS`), then `npm.cmd run validate:scheme`.
- Add a bilingual page -> create matching `.astro` files in `src/pages/` and `src/pages/en/`, register the pair in `TRANSLATED_PATHS` (`src/i18n/ui.ts`).
- Update design tokens -> wait for owner preview approval, update `DESIGN.md` first, then `src/styles/global.css`.

# CHECKLIST.md

## Before every commit
- [ ] `npm run check` (`astro check`) passes with zero errors
- [ ] `npm run lint` passes with zero errors
- [ ] `npm run build` passes (includes `validate-scheme`, `validate-seo`, `check-links`)
- [ ] No fabricated dates, URLs, credentials, or unverified numbers outside `src/data/scheme.ts`
- [ ] `PROGRESS.md` and `CHANGELOG.md` updated for milestones

## Before finalizing visual design
- [ ] Owner reviews all 3 desktop/mobile design previews
- [ ] Owner approves chosen direction (or requests changes)
- [ ] `DESIGN.md` updated from `Provisional` to `Approved`
- [ ] Final styling, SVG logo, favicon package, and OG images synced with approved theme

## Before public launch (owner action required where noted)
- [ ] Confirm the contact mailbox receives mail and test the form if `PUBLIC_CONTACT_ENDPOINT` is configured
- [ ] Legal pages (`privacy`, `terms`, `disclaimer`) reviewed by owner against final domain/contact/ad choices
- [ ] Check whether detailed departmental Government Order (GO) / official portal URL has been published post-Cabinet approval
- [ ] Domain DNS pointed and `www` -> apex 301 configured
- [ ] Live HTTPS, `/robots.txt`, `/sitemap-index.xml`, and HTTP 404 verified
- [ ] Real Lighthouse audit on deployed HTTPS URL (`>= 95` target)
- [ ] Google Search Console & Bing Webmaster verification tokens configured if desired
- [ ] Publish the AdSense account's `/ads.txt` entry, request review, and enable the Dates ad unit after **Ready** and applicable consent configuration

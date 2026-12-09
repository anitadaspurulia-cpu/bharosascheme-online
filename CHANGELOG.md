# CHANGELOG.md

## [0.8.3] - 2026-12-09

- Prepared Google Discover image and headline readiness across all core bilingual guides (`#1-1` & `#1-2`):
  - Added six topic-specific `1200x630` progressive JPEG Discover/OpenGraph banners (`public/og/discover-home.jpg`, `discover-list.jpg`, `discover-eligibility.jpg`, `discover-benefits.jpg`, `discover-apply.jpg`, `discover-updates.jpg`) matching the Warm Saffron, Sienna, and Kolkata editorial visual tone with zero overlaid clickbait text.
  - Added optional `imageAlt` prop support in `src/components/SEO.astro` (and `BaseLayout.astro`) so `og:image:alt` and `twitter:image:alt` describe each route's unique banner accurately.
  - Wired unique `image`, `imageAlt`, and tightened Discover/Article `headline` & `description` metadata across `HomeGuide.astro`, `bharosa-list`, `status-check`, `eligibility`, `eligibility-checker`, `benefits`, `benefit-calculator`, `dbt-link`, `how-to-apply`, `documents`, `document-checklist`, `tools`, `dates`, `updates` (aligned `2026-12-07` visible + JSON-LD dates), `faq`, and `official-resources` (both Bengali and English routes).

## [0.8.2] - 2026-12-07

- Added a bilingual, AdSense-safe **Bharosa / BHARSHA Prokolpo List & 23-District Verification Guide** (`/bharosa-list/` and `/en/bharosa-list/`) without hosting or mirroring third-party citizen PII PDFs:
  - Verified live (`200 OK`, `2026-12-07`) official `.gov.in` / `.nic.in` portals across all 23 West Bengal districts (plus `https://www.kmcgov.in/` & `https://wb.gov.in/` for Kolkata, and `https://bharsha.wb.gov.in/`), and documented in `src/data/districts.ts`.
  - Updated `src/data/scheme.ts` with `wb_kmc_portal` (`SOURCE_REGISTER`) and confirmed Dec 7 status (`district-list-status-2026-12-07` in `scheme.updates`): neither `bharsha.wb.gov.in` nor the 23 district portals publish a citizen-downloadable BHARSHA list PDF yet; BDO/SDO/municipal verification of ~54 lakh earlier Yuva Sathi applicants continues through 31 December 2026.
  - Built client-side searchable/filterable 23-district directory `src/components/tools/DistrictVerificationDirectory.astro` supporting Bengali, English, subdivision/town aliases, and administrative division filter pills with zero tracking or PII collection.
  - Wired `/bharosa-list/` and `/en/bharosa-list/` into `src/i18n/ui.ts` (`TRANSLATED_PATHS`, `/sitemap/`, `sitemap-0.xml`), desktop and mobile `Header.astro` (`District List`), `HomeGuide.astro` (hero visual card CTA, Tools section button, and top update entry link), `Footer.astro`, `Sidebar.astro`, and both `status-check` guides, plus FAQs addressing common phonetic/PDF queries (`varsha`, `vorsa`, `bharosa wb gov in list pdf`).

## [0.8.1] - 2026-12-07

- Prepared Google AdSense verification and site-review readiness using the owner-supplied publisher entry (`pub-9517250490531458`):
  - Added static [public/ads.txt](public/ads.txt) (`google.com, pub-9517250490531458, DIRECT, f08c47fec0942fa0`) and guarded `src/pages/[adInventory].txt.ts` against duplicate output when the static file is present.
  - Defaulted `SITE.adsense.client` (`ca-pub-9517250490531458`) and `SITE.adsense.adsTxtLine` in `src/config/site.ts` (overridable via env vars) and emitted passive `<meta name="google-adsense-account" content="ca-pub-9517250490531458">` on all indexable routes (`SEO.astro`) while keeping ad serving (`ADSENSE_SERVING_ENABLED`) disabled until AdSense approves the site.
  - Updated `Content-Security-Policy-Report-Only` in `public/_headers` to permit `pagead2.googlesyndication.com`, `*.googlesyndication.com`, `*.g.doubleclick.net`, `*.adtrafficquality.google`, `www.google.com`, and `frame-src` ad/consent frames.

## [0.8.0] - 2026-12-03

- Redesigned overall visual theme (`DESIGN.md`, `src/styles/global.css`) to the owner-approved **Warm Saffron, Burnt Sienna & Ivory Design System** matching `bharsha.wb.gov.in` aesthetics while strictly retaining independent `BharosaScheme.online` non-government attribution:
  - **Floating Glass Pill Navbar (`Header.astro`, `LanguageSwitcher.astro`):** Sticky floating rounded frosted container (`border-radius: 20px`), vibrant burnt-orange active pill, deep sienna wordmark tint, desktop/tablet radiant burnt-orange (`#e06a12 -> #b84905`) `Apply Online ↗` / `আবেদন পোর্টাল ↗` button opening `https://bharsha.wb.gov.in/`, and mobile drawer CTA.
  - **Poster-Circle Hero & Orbiting Benefit Card (`GuideShell.astro`, `HomeGuide.astro`, `Breadcrumbs.astro`):** Crisp ivory hero (`#ffffff -> #fffaf2`) with radiant 3-stop saffron polka-dot right poster circle (`#e36a12 -> #cc5406 -> #b24705`) ringed by `#ffbb02` & `#ffffff` plus subtle bottom-left polka dot texture, pulsing **Official Notification No. 1277/DYS/1S-03/2026 PDF** banner box, orbiting conic-gradient **₹1,500–₹2,000** payout visual card (`#d25a0a -> #b24705 -> #883503`) + floating glass chips on homepage, terracotta `.kpi-panel` on subpages, and primary `"Apply Online (bharsha.wb.gov.in) ↗"` CTA opening the official government portal cleanly in a new tab.
  - **Clean Non-Underlined Typography & Spotlight Cards (`BaseLayout.astro`, `global.css`, `Sidebar.astro`):** Removed permanent underlines across text/hero/timeline links (`text-decoration: none`, rich burnt-orange `#b24705` weight with warm `#fff5dc` hover tint), and added `.fx` mouse-follow saffron radial glow (`--mx`/`--my`), `-4px` card lift, top gradient accent reveal bar, and icon rotation across tier, rule, action, timeline, content, and sidebar cards.
  - **Animated Connected-Line Workflow (`ProcessFlow.astro`, `HomeGuide.astro`, `how-to-apply.astro`, `en/how-to-apply.astro`):** Built the radiant terracotta-sienna 4-step workflow band with amber aurora glows, rounded-square glass step nodes, yellow-to-gold (`#fce400 -> #ffbb02`) active illumination, and animated connecting progress rail (`.flow-track` / `.flow-fill`, collapsing vertically on mobile `<= 819px`) that steps automatically and fills immediately to any step card on hover/focus.
  - **Editorial polish (`Footer.astro`, `FAQ.astro`, `Notice.astro`):** Brighter warm burnt-orange footer gradient (`#a64305 -> #7e3103`) with direct official portal & GO PDF links and fixed `how-to-apply` phrasing.

## [0.7.0] - 2026-12-03

- Verified and integrated the official **BHARSHA (`ভরসা`)** portal (`https://bharsha.wb.gov.in/`) and Official Notification **No. 1277/DYS/1S-03/2026** (`25.11.2026`, `SKM_C45826112516080.pdf`) into `src/data/scheme.ts` (`REVIEW_DATE = 2026-12-03`).
- Updated confirmed scheme facts across `scheme.ts` and all bilingual guides (`/`, `/en/`, `/eligibility/`, `/benefits/`, `/dates/`, `/how-to-apply/`, `/status-check/`, `/documents/`, `/dbt-link/`, `/updates/`, `/official-resources/`, `/faq/`, `/tools/`):
  - Effective date and age cut-off (`21–45` as on `01.01.2027`), maximum 5-year support duration, undergoing/completed Government ITI Rs 2,000 tier, sole Aadhaar-seeded bank account, official helpline (`6292248888`, `bharsha.yss@gmail.com`), Divyangjan/Manabik pension allowance, SIR 2026 / Tribunal / CAA condition, and explicit note that GO 1277 sets no income ceiling.
  - Added clear hero/sidebar/guide links to `bharsha.wb.gov.in` and Notification No. 1277 PDF while warning visitors that public online registration has not opened yet and `Official login` (`BYS_Admin_Login.aspx`) is strictly for verification officers.
- Upgraded `EligibilityChecker.astro` to accept Date of Birth (computing exact age on `01.01.2027`), support the Divyangjan/Manabik pension exception, and evaluate the Section A(7) electoral roll / SIR 2026 / CAA requirement; upgraded `BenefitCalculator.astro` to support 1–60 months (up to 5 years per GO 1277).
- Added Warm Saffron & Cream visual design preview (`_previews/preview-4-bharsha-saffron.html`) inspired by the BHARSHA palette for owner review without altering approved `DESIGN.md` tokens.

## [0.6.15] - 2026-11-27

- Replaced inline calculator and eligibility forms on `HomeGuide.astro` (`/` and `/en/`) with launch cards pointing to the dedicated tool routes, keeping interactive tools strictly untracked on `/eligibility-checker/`, `/benefit-calculator/`, and `/document-checklist/`.
- Moved `GTM-T3P77456` directly below `<meta charset="utf-8" />` at the top of `<head>` and enabled it on `/` and `/en/` (`BaseLayout.astro`) so Google Tag verification detects the root domain while dedicated tool and contact pages remain untracked.

## [0.6.14] - 2026-11-27

- Added owner-supplied Google Tag (`GTM-T3P77456`, configurable via `PUBLIC_GTM_ID`) on non-tool, non-contact indexable pages (`BaseLayout.astro`), keeping interactive tool pages (`/`, `/benefit-calculator/`, `/document-checklist/`, `/eligibility-checker/`) and `/contact/` excluded from tracking.
- Updated `PrivacyPage.astro` and `public/_headers` `Content-Security-Policy-Report-Only` directives to reflect Google Tag / Google Analytics measurement accurately.

## [0.6.13] - 2026-11-27

- Reduced on-site content duplication across bilingual homepage, guide, and interactive tool pages:
  - Added `compact` mode to `BenefitCalculator.astro` and `EligibilityChecker.astro` for homepage embedding (`HomeGuide.astro`), replaced the full 12-item homepage FAQ duplicate with 3 concise homepage quick-reference Q&As linking to `/faq/`, and replaced repeated homepage update essays with compact milestone links to `/updates/`.
  - Removed duplicate inline tool embeds from `/benefits/`, `/documents/`, `/eligibility/` (and `/en/` mirrors), replacing them with clean launch cards pointing to `/benefit-calculator/`, `/document-checklist/`, and `/eligibility-checker/` (and updated `BaseLayout.astro` `pagesWithTools`).
  - Rewrote overlapping tool-page prose on `/benefit-calculator/`, `/document-checklist/`, and `/eligibility-checker/` around calculator walkthroughs, verification folder ordering, and outcome interpretation, and added an official portal verification log table to `/updates/` & `/en/updates/`.

## [0.6.12] - 2026-11-27

- Added host-scoped `X-Robots-Tag: noindex` header for `https://bharosascheme-online.pages.dev/*` in `public/_headers` so the default `.pages.dev` subdomain stays deindexed without affecting `https://bharosascheme.online/`.
- Updated `validate-seo.mjs` to enforce the `.pages.dev` `X-Robots-Tag: noindex` rule in `dist/_headers` and block accidental global `X-Robots-Tag` headers.

## [0.6.11] - 2026-11-27

- Replaced Astro-bundled error routes (`src/pages/404.astro`, `src/pages/500.astro`) with standalone self-contained static HTML pages (`public/404.html`, `public/500.html`) that use zero `/_astro/*` CSS, JS, or font bundles while preserving youth-emblem favicons, `noindex` meta tags, and bilingual navigation recovery.
- Strengthened `validate-seo.mjs` to verify XML contents of `sitemap-index.xml` and `sitemap.xml` and enforce zero `_astro` references inside error pages.

## [0.6.10] - 2026-11-27

- Kept visible header and footer navigation labels in English across Bengali and English routes, and removed the Sitemap link from the footer while retaining the sitemap pages.
- Shortened eligibility-table status pills to prevent awkward wrapping, shortened the eligibility snapshot overlap value, and softened emphasized example text.

## [0.6.9] - 2026-11-27

- Moved the Home menu item to the main desktop and mobile navigation. Rebuilt the tab icons from the youth emblem and refreshed references on every HTML page.
- Added Bengali and English sitemap directories and made the XML sitemap available in development as well as the static build. Added bilingual recovery links to both error pages.
- Reduced font and logo transfers, disabled the development toolbar, expanded dev SSR warmup, enabled intent-based link prefetching, and made section links jump immediately.
- Restored the full bilingual homepage `<h1>` (`পশ্চিমবঙ্গ ভরসা প্রকল্প ২০২৬ (Bharosa Scheme)` / `West Bengal Bharosa Scheme 2026`), removed regressed `"Independent information site"` / `"স্বাধীন তথ্যসাইট"` labels from homepage notices and OpenGraph images, and re-rendered crisp Hind Siliguri + Inter sharing cards (`og/default.png`, `og/bengali.png`).
- Restored the responsive interactive contact form with Progressive/Mailto email submission on `/contact/` and `/en/contact/`, added India DPDP Act & children's privacy disclosures to `/privacy/` and `/en/privacy/`, added CLS `min-height` reservation on `AdSlot`, added `_headers` cache control for XML sitemaps, and hardened sitemap file checks in `validate-seo.mjs`.

## [0.6.8] - 2026-11-27

- Restored Home in the footer and moved the applicant guidance directly below the older allowance reports on both homepages. The table of contents follows the new order.
- Served Inter and Hind Siliguri locally and deferred the footer logo until it approaches the viewport.

## [0.6.7] - 2026-11-27

- Distinguished Bharosa, Banglar Yuva Sathi and the Yuvashakti proposal across both languages. The bilingual homepage now reads its scheme snapshot, benefit cards, and comparisons from the scheme data.
- Localized Bengali navigation, surfaced Documents and Updates in the mobile menu, added a footer correction link, and improved keyboard navigation and narrow-screen tables.
- Simplified the smallest tab icon, reduced the header emblem download, and added evergreen Bengali and English sharing images.
- Updated the bilingual contact and privacy pages and gave the policies an effective date separate from scheme reviews.
- Added a public launch check and a configurable `ads.txt` endpoint. A single manual placement per language is available on the Dates guide after activation.

## [0.6.6] - 2026-11-26
### Changed (Homepage Card-First Visual Refresh)
- Moved applicant-path and payout cards above the reference/date tables on both homepages, and reshaped the hero snapshot into six compact facts covering amount, age/family, eligibility, dates, payment mode, and official status.
- Restyled homepage cards with white surfaces, soft elevation, a navy featured payout card, larger amounts, pill actions, and stronger card headings.
- Compacted the hero snapshot into a six-row spec list with smaller labels/values, removed its duplicate footer buttons, and tightened the panel width.
- Replaced the visible `Bharosa.online` wordmark with `Bharosa Scheme` across the header, footer logo SVGs, OG card, and about-page logo alt text.
- Replaced decorative H2 underlines with warm tinted section bands, removed underline hover states from cards, TOC, breadcrumbs, footer, and email links, and kept prose-link affordances intact.

## [0.6.5] - 2026-11-26
### Changed (Bilingual H1 Alignment & Eyebrow/Brand Copy Refinement)
- Aligned the English homepage `<h1>` (`West Bengal Bharosa Scheme 2026: Allowance, Dates, Eligibility & Verification`), page `<title>`, and JSON-LD `headline` directly with the approved Bengali `<h1>`, and harmonized inner English headings (`/en/benefits/`, `/en/status-check/`).
- Replaced repetitive "Independent Guide" / "Independent WB Guide" / "স্বাধীন বাংলা গাইড" labels across the hero eyebrow pill (`GuideShell.astro`), SVG logo subtitles (`logo-dark.svg`, `logo-light.svg`), OpenGraph card (`og/default.png`), SEO alt text, footer, sidebar, and UI metadata with clean Cabinet-decision and non-government informational phrasing.

## [0.6.4] - 2026-11-26
### Fixed (Mobile & Cross-Platform Brand Icons)
- Replaced legacy checkmark favicons and Safari pinned-tab artwork with the youth emblem, regenerated the favicon/PWA/touch/tile assets with safer padding, versioned icon references to avoid stale browser caches, and added icon-family validation plus an `npm run icons:generate` rebuild command.

## [0.6.3] - 2026-11-26
### Changed (Reading Comfort & Touch Accessibility)
- Improved article text measure and Bengali/English reading rhythm, scaled headings for clearer hierarchy, and refined hero/sidebar breakpoints for tablet and compact desktop widths.
- Increased primary navigation, language, FAQ, tool option, and mobile action targets for easier touch interaction.

## [0.6.2] - 2026-11-26
### Changed (Responsive Layout & Icon Reference Validation)
- Made information-card grids adapt to available width, kept footer columns readable at tablet sizes, tightened small-screen tool spacing, and added wrapping/shrink safeguards for long bilingual content.
- Extended the built-site link validator to check Safari pinned-tab icons, PWA manifest icon files, and Windows tile assets referenced by `browserconfig.xml`.

## [0.6.1] - 2026-11-26
### Changed (Youth Emblem + Bharosa o✓ Wordmark Brand System)
- **Custom Youth & Trust Brand Identity (`public/brand/`, `Header.astro`, `Footer.astro`, `about.astro`, `og/default.png`):** Generated a circular two-tone Youth & Career Emblem (`emblem.png`, `symbol.svg`) matching the uploaded reference palette cleanly (royal navy crescent, golden rising sun, youth students with backpack/book, emerald briefcase leaf), paired with crisp **`Bhar[o✓]sa`** `.online` (`— INDEPENDENT WEST BENGAL GUIDE —`) vector wordmarks (`logo-dark.svg`, `logo-light.svg`) and a high-contrast **`o✓`** browser tab icon (`favicon.svg`, `favicon-16x16.png`, `favicon-32x32.png`, `favicon.ico`, `safari-pinned-tab.svg`).
- Updated all Android (`192`, `512`, `icon-maskable-512x512.png`), Apple iPhone/iPad (`152`, `167`, `180`), Desktop (`96`), Windows (`mstile-150x150.png`), and `1200x630` OpenGraph (`og/default.png`) assets, plus responsive Header inline emblem + CSS `Bhar[o✓]sa` lockup across `320px–1920px`.

## [0.6.0] - 2026-11-26
### Added & Changed (AdSense-Ready Legal Suite, Email + Responsive Contact Page & Multi-Platform Brand Assets)
- **Full Cross-Platform Brand & Icon Suite (`public/`):** Redesigned SVG monogram (`brand/symbol.svg`, `favicon.svg`), safari mask (`safari-pinned-tab.svg`), and dual-theme horizontal wordmarks (`brand/logo-dark.svg`, `brand/logo-light.svg`), plus raster PNGs across desktop (`favicon-16/32/48/96.png`, multi-frame `favicon.ico`), iPhone/iPad (`apple-touch-icon*.png` `152/167/180`), Android PWA (`android-chrome-192/512.png` + `icon-maskable-512x512.png`), Windows Tile (`mstile-150x150.png`, `browserconfig.xml`), updated `site.webmanifest` (`#0b1c33`), `BaseLayout.astro` links, and matching `1200x630` OpenGraph card (`og/default.png`).
- **Editorial Contact Email & Responsive Contact Page (`site.ts`, `seo.ts`, `Footer.astro`, `contact.astro`, `en/contact.astro`, `global.css`):** Set `contact@bharosascheme.online` cleanly in site config, JSON-LD `Organization.contactPoint`, and Footer, and built a responsive 2-col (`1`-col below `768px`) inquiry form + direct copyable email card (`PUBLIC_CONTACT_ENDPOINT` optional override with clean `mailto:` fallback).
- **AdSense-Ready Policy & Legal Suite (`about`, `privacy`, `terms`, `disclaimer`, `editorial-policy` in BN & EN):** Upgraded all 10 bilingual policy/about pages with Google AdSense / DoubleClick cookie & `adssettings.google.com` / `aboutads.info` opt-out disclosures, Indian DPDP Act correspondence rights, publisher independence transparency, brand showcase, and clean non-draft copy.

## [0.5.3] - 2026-11-26
### Changed (Streamlined Unified Header Menu & Editorial Reading Polish)
- **Minimal Unified Navigation (`Header.astro`, `Footer.astro`, `Sidebar.astro`):** Simplified both desktop and mobile navigation to the exact same 6 core links (`Home`, `Eligibility`, `Benefits`, `How to Apply`, `Status Check`, `Tools`), moving `FAQ`, `DBT Link`, `Documents`, `Dates`, and `Updates` to the footer & sidebar while giving desktop links calm minimalist ghost/active-pill styling matching mobile.
- **Calm Reading Surface & Visual Polish (`global.css`, `Notice.astro`, `index.astro`, `en/index.astro`):** Placed `.main-col` on a clean unified white surface, softened `h2.sec-h` from heavy bordered rectangles into typographic hairline headers, toned down table headers (`#f1f5f9`), removed repetitive `announced` badge spam inside reference tables, removed inline `sportsandyouth.wb.gov.in` links from the top notice bar, and labelled the Youth Welfare portal cleanly in `Sidebar.astro`.

## [0.5.2] - 2026-11-25
### Changed (Homepage Tables-First Ordering, Scannable Visual Cards & Editorial Titles)
- **Homepage Priority Reordering (`index.astro`, `en/index.astro`):** Placed the complete Bharosa Scheme Reference Table (`#overview`) and Rollout/Disbursement Schedule (`#dates`, including second-week monthly DBT transfer and 15-day review cadence) immediately below the hero and quick index, followed by Applicant Tracks (`#action-tracks`), Payout Tiers & Benefit Calculator (`#benefits`), Eligibility Rules & Interactive Checker (`#eligibility`, `#tools`), Documents/NPCI DBT (`#documents`), Single-Scheme Name Clarity (`#comparison`), Outdated Claim Debunking (`#reality-check`), Timeline (`#updates`), Official Sources (`#sources`), and FAQ (`#faq`).
- **Scannable Homepage Card Grids (`global.css`):** Added `.track-grid` / `.track-card`, `.tier-grid` / `.tier-card`, and `.rule-grid` / `.rule-card` UI components replacing generic stacked text blocks and long bullet lists while keeping `320px–1920px` overflow-free.
- **Editorial Title & SEO Polish:** Removed numbered section prefixes and AI-generic hero/subhead patterns while adding verified screening figures (`~54 lakh`, `2,52,930` Annapurna exclusions, `1,16,625` below-Madhyamik records), `apas.wb.gov.in` vs `cmo.wb.gov.in` clarification, and exam fee waiver details cleanly.

## [0.5.1] - 2026-11-25
### Changed (Desktop Nav Parity, Key Snapshot Hero & Citizen-Priority Homepage Flow)
- **Desktop Menu Parity (`Header.astro`):** Styled desktop `.hdr__nav a` links as crisp bordered card buttons (`var(--paper)` fill, `var(--radius)`, `var(--navy-50)` hover, `--navy-900` active fill) matching the mobile menu tile system across `960px–1920px`.
- **Expanded Key Scheme Snapshot (`GuideShell.astro`, `global.css`, `index.astro`, `en/index.astro`):** Expanded `.kpi-panel` from 3 to 6 scannable snapshot tiles (Phase-1 Graduate & Class 10/12 amounts, Jan 2027 payout window, 21–45 age & family cap, 31 Dec 2026 54L scrutiny deadline, and GO/portal availability) plus direct hero panel links to the Eligibility Checker and Dates schedule.
- **Anti-Generic Hero & Clear Single-Scheme Naming (`index.astro`, `en/index.astro`, `how-to-apply.astro`, `en/how-to-apply.astro`, `status-check.astro`, `en/status-check.astro`):** Replaced generic `: Online Apply, Status & Benefits` titles/H1s and eliminated confusing `"Bharosa & Yuba Sathi Form"` phrasing so users clearly see Banglar Yuva Sathi was the previous scheme name renamed to Bharosa Scheme (only Yuvashree under Labour Dept is a separate scheme).
- **Citizen-Priority Homepage Reordering (`index.astro`, `en/index.astro`):** Moved critical user tasks to the top (What to Do Now 3-track card -> Monthly Rates & Benefit Calculator -> Eligibility Rules & Browser Checker -> Documents/NPCI DBT -> Key Dates), pushing reference tables, name clarity, rumour debunking, timelines, sources, and FAQs cleanly below.

## [0.5.0] - 2026-11-25
### Changed (Modern Civic Navy & Terracotta Responsive UI Overhaul)
- Fixed `320px` header collision (`Header.astro`, `LanguageSwitcher.astro`): compact brand/abbr switching (`বাং / EN` below `440px`), `min-width: 0` ellipsis guard, and replaced the `14`-link vertical mobile dropdown with a clean 2-column essential menu drawer (`max-height` scrollable).
- Fixed desktop/high-res header active indicator (replaced `inset 0 -2px` bottom line with clean dark-navy rounded pill styling) and widened container from `1140px` to `1260px` (`minmax(0, 1fr) 330px` above `960px`) for better balance on `1440px`–`1920px` displays.
- Redesigned Hero section (`GuideShell.astro`, `ArticleMeta.astro`, `global.css`) with a deep Civic Navy gradient banner (`#0b1c33 → #1c3f6e`), frosted Key Figures KPI panel, visible mobile/desktop primary & secondary CTA buttons (`Online Apply & Form Guide →`, `Eligibility Checker`, `Status Check Portals`), and compact inline date metadata.
- Applied dynamic **Civic Navy & Terracotta** design palette (`#f3f6fa` canvas, `#ffffff` elevated cards, `#0b1c33` hero & footer, `#c2410c` CTA accents), updated `symbol.svg` / `favicon.svg`, and fixed `--font-bengali` font stack order (`'Inter', 'Hind Siliguri', ...`) so English text & numerals render sharply alongside Bengali script while preserving `3.41 kB` gzipped JS.

## [0.4.2] - 2026-11-25
### Added & Updated (Competitor Keyword Gap Implementation)
- Created bilingual **DBT Aadhaar Link & NPCI Bank Seeding Status Check** guides (`/dbt-link/` and `/en/dbt-link/`), registered in `TRANSLATED_PATHS` (`src/i18n/ui.ts`), Footer, Sidebar, and mobile navigation (`44` total routes, `42` indexable).
- Verified live official portals (`myaadhaar.uidai.gov.in`, `www.npci.org.in`, `dbtbharat.gov.in`, `apas.wb.gov.in` timeout noted honestly) in `SOURCE_REGISTER` (`src/data/scheme.ts`).
- Clarified **Amader Para Amader Samadhan (`apas.wb.gov.in`)** vs **Apnar Sarkar Apnar Pashe** (`apas wb gov in yuva sathi`), common West Bengal transliteration spellings (`Yuvasathi`, `Jubo Sathi Prokolpo`, `Jubo Sokti Prokolpo`), `31 December 2026` scrutiny last date, and DBT payment status across `/`, `/en/`, `/status-check/`, `/how-to-apply/`, `/documents/`, and `/dates/`.

## [0.4.1] - 2026-11-25
### Changed (SERP Title/H1 Format & Target Search FAQs)
- Updated `<title>`, `<h1>`, and meta descriptions across all core `/` and `/en/` pillar pages to match high-intent bilingual search phrasing (`Bharosa Scheme 2026 (ভরসা প্রকল্প): Online Apply, Status & Benefits`) targeting `yuva shakti`, `yuva shakti west bengal online apply`, `bharosa scheme in west bengal`, `yuva shakti bharosa card scheme`, `banglar yuba sathi scheme`, and `yuva shakti online apply date` within clean `53–68` character title limits.
- Updated `FAQS` in `src/data/scheme.ts` (both `bn` and `en`) with source-verified answers covering all 12 citizen search questions (start window, whether Yuva Sathi is stopped or open, eligibility, form filling, online apply status, status checking, official websites, WB Yuva Shakti Yojana, unemployed youth options, and state welfare schemes).

## [0.4.0] - 2026-11-25
### Changed & Upgraded (Content Depth + Technical SEO)
- **Complete Editorial & Anti-Generic Rewrite (`/`, `/en/`, and all 16 pillar guides):** Rewrote core Bengali (`bn-IN`) and English (`en-IN`) guides to replace repetitive summary text with citizen-first, practical West Bengal guidance — 4-scheme disambiguation (`Bharosa` vs `Yuva Sathi` vs `Yuvashakti` vs `Yuvashree / Employment Bank`), Track A/B/C decision tables, real-world household cap examples, Aadhaar-NPCI DBT troubleshooting, January vs February payout clarifications, and fake `.com` / WhatsApp APK scam warnings.
- **Page-Specific FAQ Accordions + `FAQPage` Schema:** Added tailored visible `<FAQ>` sections on `how-to-apply`, `status-check`, `eligibility`, `benefits`, `documents`, and `dates` (in both `/` and `/en/`) to address specific People-Also-Ask search queries.
- **Linked Schema.org `@graph` & SERP Title Engineering:** Added `buildPageGraph()` in `src/utils/seo.ts` connecting `Organization`, `WebSite`, `WebPage` (`SpeakableSpecification`), and full `Article` nodes (`image`, `author`, `publisher`, `datePublished`, `dateModified`, `keywords`, `isAccessibleForFree`), tightened smart `<title>` length in `src/components/SEO.astro` (`<= 72` chars), and added strict `Article` field, title-length, heading hierarchy, and `img[alt]` gates to `scripts/validate-seo.mjs`.

## [0.3.0] - 2026-11-25
### Added
- **Approved Visual Architecture (`Preview 1: Ink & Clay`)** finalized in `DESIGN.md` with owner selection and rolled out across all guide, FAQ, tools hub, and interactive utility pages (`1140px` 2-column grid with sticky `310px` `Sidebar`, `.intro-band`, KPI strips, quick-jump chips, collapsible 2-column TOC, vertical timeline cards, left-accented H2 banners, and high-contrast `thead` tables).
- Enriched content across homepage, core guides, `/faq/`, `/tools/`, and individual interactive tool pages (`/eligibility-checker/`, `/benefit-calculator/`, `/document-checklist/` in `/` and `/en/`) with worked scenarios, cumulative payout tables, 15-day review and 2nd-week DBT clarifications, and safe NPCI/Aadhaar verification guidance.
- Expanded `src/data/scheme.ts` `FAQS` to 9 verified bilingual Q&As covering 15-day Youth Welfare verification and 2nd-week monthly DBT disbursements.

### Changed & Polished
- Upgraded SEO metadata & structured data: added `WebApplication` JSON-LD across all 6 tool routes, `CollectionPage` JSON-LD on tools hubs, `Article` JSON-LD on guide/FAQ routes, and localized `og:image:alt` / `twitter:image:alt` tags in `src/components/SEO.astro`.
- Upgraded `scripts/validate-seo.mjs` (enforces unique descriptions, `45..220` char lengths, OpenGraph/Twitter presence) and `scripts/check-links.mjs` (verifies same-page `#hash` anchor IDs resolve cleanly).
- Refined CSS hover/focus transitions (`150ms`), consolidated `.contact-form` and `.article__hdr` styling into `src/styles/global.css`, and improved `@media print` rules for clean checklists and articles.

## [0.2.0] - 2026-11-25
### Added
- Recovered and initialized full Astro 5 + TypeScript strict project structure with npm lockfile and Git repository.
- Conducted primary-source verification of the `2026-11-23` West Bengal State Cabinet decision on **Bharosa Scheme (Bhorosha Karmasuchi)** across *The Indian Express*, *The Hindu*, *Ei Samay*, and *ETV Bharat*, plus official `.gov.in` portal checks and competitor audits (`yubashakti.co.in`, `bharosascheme.com`).
- Populated `src/data/scheme.ts` and `RESEARCH.md` with typed verification statuses (`confirmed`, `announced`, `proposed`, `pending`, `superseded`) and direct source citations.
- Built browser-only tools (`EligibilityChecker`, `BenefitCalculator`, `DocumentChecklist`), shared layout/SEO/i18n/breadcrumb/FAQ/notice/AdSlot components, `public/_headers`, `public/robots.txt`, and `linkedom`-based build validators.
- Prepared full Bengali (`/`) and English (`/en/`) content, tool, legal, and custom `404`/`500` routes, plus three realistic desktop/mobile design previews awaiting owner approval before finalizing `DESIGN.md`.

### Fixed from Previous Chat Scaffold
- Removed `1970-01-01` and `2025-01-01` placeholder review dates.
- Removed incorrect `yubashakti.co.in` classification as `govt-portal`; separated Bharosa Scheme, Banglar Yuva Sathi, and Yuvashakti clearly.
- Fixed Indonesian `pemerintah` typo in Bengali homepage notice, empty `<time>` tag, unescaped apostrophe in `Footer.astro`, and `BaseLayout`/`SEO` prop mismatch.
- Escaped JSON-LD blocks cleanly and upgraded `validate-seo.mjs` and `check-links.mjs` to `linkedom` DOM checks.

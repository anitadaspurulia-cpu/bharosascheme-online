# RESEARCH.md — Verified Scheme Facts, Sources, Competitors & Search Intent

**Last full review:** 2026-11-25
**Verification method:** Live web search + direct HTTP DOM inspection of primary press reports (`indianexpress.com`, `thehindu.com`, `eisamay.com`, `etvbharat.com`), official West Bengal portals (`wb.gov.in`, `sportsandyouth.wb.gov.in`, `employmentbankwb.gov.in`, `yubasathi.wb.gov.in`, `cmo.wb.gov.in`), and competitor domains (`yubashakti.co.in`, `bharosascheme.com`).

---

## 1. Distinction Between Scheme Names (Never Conflate)

| Scheme / Label | Actual Meaning | Current Status (`2026-11-25`) |
|---|---|---|
| **Bharosa Scheme / ভরসা কর্মসূচি** | Restructured West Bengal youth unemployment assistance programme cleared by the State Cabinet at Nabanna on `2026-11-23`, replacing Yuva Sathi under Youth Welfare Department. | `announced` (Cabinet-cleared; formal departmental GO PDF awaited) |
| **Banglar Yuva Sathi (`বাংলার যুবসাথী`)** | Pre-election flat ₹1,500/month scheme launched Feb 2026 (`yubasathi.wb.gov.in`). ~54 lakh existing digitized records undergoing verification through `2026-12-31`. | `superseded` |
| **Yuvashakti / Yuva Shakti Bharosa Card** | 2026 Assembly Election manifesto & WB Budget 2026–27 umbrella promise (₹3,000/₹2,000/month). Higher rates deferred to FY 2028–29 (`2028-04` onward). | `proposed` (Phase-2 commitment) |

---

## 2. Verified Facts Summary (As of 2026-11-25)

| Fact | Value | Verification Status | Direct Primary Evidence |
|---|---|---|---|
| Cabinet approval date | `2026-11-23` | `announced` | `indian_express_2026_11_23`, `the_hindu_2026_11_23`, `eisamay_2026_11_23`, `etv_bharat_2026_11_23` |
| Nodal department | Youth Welfare Dept (`Department of Youth Services and Sports`) | `announced` | `indian_express_2026_11_23`, `etv_bharat_2026_11_23`, `wb_youth_sports_portal` |
| Phase 1 rate — Graduates & Govt Vocational / ITI diploma | ₹2,000 / month for first 15 months (Jan 2027 – Mar 2028) | `announced` | `indian_express_2026_11_23`, `eisamay_2026_11_23`, `etv_bharat_2026_11_23` |
| Phase 1 rate — Non-graduates | ₹1,500 / month for first 15 months (Jan 2027 – Mar 2028) | `announced` | `indian_express_2026_11_23`, `eisamay_2026_11_23`, `etv_bharat_2026_11_23` |
| Phase 2 rate (FY 2028–29+) | ₹3,000 (graduates) / ₹2,000 (non-graduates) | `proposed` | `indian_express_2026_11_23`, `etv_bharat_2026_11_23` |
| Age limit | 21 to 45 years | `announced` | `indian_express_2026_11_23`, `etv_bharat_2026_11_23` |
| Minimum education | Madhyamik (Class 10) implied by screening out 1,16,625 below-Madhyamik records | `announced` | `etv_bharat_2026_11_23` |
| Family cap | Max 2 members per family | `announced` | `eisamay_2026_11_23`, `etv_bharat_2026_11_23` |
| Overlapping scheme exclusion | Annapurna Yojana (₹3,000/mo) recipients excluded concurrently | `announced` | `eisamay_2026_11_23`, `etv_bharat_2026_11_23` |
| Bank / Aadhaar rule | Aadhaar-linked bank account mandatory for DBT (2nd week of month) | `announced` | `eisamay_2026_11_23`, `etv_bharat_2026_11_23` |
| Existing beneficiary scrutiny | Through `2026-12-31` (~54 lakh records) | `announced` | `indian_express_2026_11_23`, `etv_bharat_2026_11_23` |
| Family income ceiling | Secondary blogs cite `< ₹1 lakh/yr`, but unconfirmed in Nov 23 verbatim primary quotes / GO | `pending` | — |
| Official Bharosa GO PDF & portal URL | Not yet published on `wb.gov.in` or `sportsandyouth.wb.gov.in` | `pending` | `wb_portal`, `wb_youth_sports_portal` |

*Technical note on `.gov.in` HTTP checks (2026-11-25):* `wb.gov.in`, `sportsandyouth.wb.gov.in` (React SPA), and `employmentbankwb.gov.in` returned HTTP 200. `yubasathi.wb.gov.in` and `cmo.wb.gov.in` reached their servers but failed strict OpenSSL 3 Node fetch with `ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED` (legacy NIC/WB TLS setup). `wbyouthservices.gov.in` timed out.

---

## 3. Competitor Audit (Inspected 2026-11-25)

### `https://yubashakti.co.in/` (and `/bharosa-scheme/`, `/apply-process.html`, `/status-check.html`)
- **Structure & Scale:** Static HTML site (`lang="en"`, no `hreflang`), 10-item top nav (`index.html`, `apply-process.html`, `status-check.html`, `dbt-link.html`, `documents-required.html` + anchor jumps), 6,682 words on homepage, 9 data tables, 0 interactive tools, heavy Google AdSense (`ca-pub-7434390860898657`), push notification script (`push.yubashakti.co.in/push.js`), WhatsApp Channel CTAs.
- **SEO & Trust Gaps:**
  - Severe keyword stuffing in `<title>` and opening paragraphs (`Yubo Shakti`, `Jubo Shakti`, `Yuba Sakti`).
  - Meta description says *"Official Yuvashakti Portal guide for 2026"* / *"Official guide to West Bengal Bharosa Scheme"*, risking confusion with official portals despite footer disclaimer.
  - Internal contradictions: homepage hero still states *"launch in October 2026"* and *"₹3,000/month for graduates"* immediately above the `2026-11-23` Cabinet briefing section announcing January 2027 and ₹2,000/₹1,500. `status-check.html` last updated July 2026.
  - No true Bengali-first page hierarchy (`bn-IN` / `en-IN` reciprocal `hreflang`).

### `https://www.bharosascheme.com/`
- **Structure & Scale:** Blogger site (`263 KB` HTML) redirecting/canonicalizing root directly to a single blog post (`/2026/11/yuva-shakti-bharosa-scheme-west-bengal.html`); `sitemap.xml` contains only 1 URL.
- **SEO, Accessibility & Trust Gaps:**
  - `viewport` meta includes `maximum-scale=1`, impeding pinch-zoom accessibility on mobile devices.
  - Loads jQuery 3.5.1, GTM, Blogger comment/widget scripts; footer links go to Blogger template authors (`templateify.com`, `templatelib.com`) with no visible About, Editorial Policy, Privacy, or Disclaimer links.
  - Links out to third-party blog (`sarkarisuvidha.in`) for form PDF downloads rather than official `.gov.in` portals; zero primary citations or `hreflang`.

### Structural Opportunity for `bharosascheme.online`
1. True **Bengali-first** (`bn-IN`) authority with full **English mirror** (`/en/`, `en-IN`) and validated reciprocal `hreflang`.
2. Zero AdSense clutter, zero push-notification spam, clean accessible typography, and strict `confirmed` vs `announced` vs `proposed` vs `pending` status transparency.
3. Three genuinely helpful browser-only tools (Category-aware Benefit Calculator, Eligibility Checker, Printable Document Checklist) unavailable on either competitor.

---

## 4. Search Intent Analysis (No Invented Volumes)

- **Bengali search intent:**
  - Informational/Verification: `ভরসা প্রকল্প কি`, `ভরসা কর্মসূচি নিয়ম`, `যুবসাথী নাকি ভরসা প্রকল্প`, `অন্নপূর্ণা যোজনা থাকলে ভরসা পাওয়া যাবে কি`.
  - Financial & Eligibility: `ভরসা প্রকল্পে কত টাকা দেয়`, `স্নাতক ও আইটিআই ভরসা ভাতা`, `ভরসা প্রকল্পের বয়সসীমা ও যোগ্যতা`.
  - Action & Tracking: `ভরসা প্রকল্প আবেদন পদ্ধতি`, `আপনার সরকার আপনার পাশে ভরসা আবেদন`, `যুবসাথী স্ট্যাটাস চেক`, `ভরসা প্রকল্পের টাকা কবে ঢুকবে`.
- **English search intent:**
  - Overview & Differentiation: `Bharosa scheme West Bengal`, `Bhorosha Karmasuchi vs Yuva Sathi`, `Suvendu Adhikari Bharosa allowance 2026`.
  - Operational: `Bharosa scheme eligibility age 21 to 45`, `Bharosa scheme Rs 2000 graduate Rs 1500 non graduate`, `Bharosa scheme apply online official website`, `yubasathi.wb.gov.in status check`, `Bharosa scheme documents required`.

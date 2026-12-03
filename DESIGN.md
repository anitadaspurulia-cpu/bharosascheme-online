# DESIGN.md — Warm Saffron, Burnt Sienna & Cream Design System

Status: **Owner-Approved Visual Redesign (`v0.8.0`)** — Updated per owner direction on 2026-12-03 to closely align with the visual polish, warm cream-and-saffron palette, floating pill navigation, poster-circle hero, cursor spotlight hover physics, and animated connected-line process flow of the live BHARSHA portal (`https://bharsha.wb.gov.in/`), while strictly preserving independent non-government identity (`BharosaScheme.online`).

---

## 1. Visual Identity & Non-Affiliation Rules

- **Brand:** `BharosaScheme.online` — independent bilingual citizen guide (Bengali primary, English mirror under `/en/`).
- **No Fake Government Affiliation:** Never display the West Bengal State Emblem, Chief Minister photography, `.gov.in` claims, or fake staff login links (`Official login`). Every button linking to `https://bharsha.wb.gov.in/` or its Notification PDF clearly marks the destination as an external Government portal.

---

## 2. Color Palette Tokens (`src/styles/global.css`)

| Token | Hex / Value | Role |
| :--- | :--- | :--- |
| `--paper` | `#fffdf9` | Page warm ivory canvas |
| `--surface` | `#ffffff` | Card and panel surface |
| `--surface-2` | `#fff7eb` | Secondary warm cream tint (table alt, soft callout) |
| `--line` | `#f2e1c9` | Hairline borders and card frames (`bharsha.wb.gov.in` `--line`) |
| `--line-strong` | `#e4c19a` | Focus and emphasized container borders |
| `--sienna-950` / `--navy-950` | `#5a2203` | Deep warm ink headings (`bharsha.wb.gov.in` `--ink`) |
| `--sienna-900` / `--navy-900` | `#7e3103` | Rich burnt sienna (dark bands, ProcessFlow base, Footer base) |
| `--sienna-800` / `--navy-800` | `#a84305` | Secondary warm sienna stop (`--navy`) |
| `--burnt-700` / `--accent-700` | `#b24705` | Warm burnt-orange text links & hover emphasis (AA contrast, zero underlines) |
| `--burnt-600` / `--accent-600` | `#cc5406` | Saturated saffron-orange circles, dots, accents |
| `--burnt-500` / `--accent-500` | `#e06a12` | Bright tangerine CTA highlight stop |
| `--saffron-500` | `#ffbb02` | Marigold halo ring, meter, and active workflow accent |
| `--saffron-300` | `#fce400` | Bright lemon-saffron highlight stop |
| `--saffron-50` | `#fff8eb` | Clean warm off-white hover tint |
| `--ink-900` | `#5a2203` | Primary heading ink |
| `--ink-700` | `#4b3a2e` | Primary body paragraph text |
| `--ink-500` | `#7a6656` | Secondary warm caption text |

Semantic feedback tokens (`--ok-*`, `--warn-*`, `--danger-*`, `--teal-700`) preserve >= 4.5:1 WCAG AA contrast across light cards and dark sienna containers.

---

## 3. Typography

- **Bengali UI & Body:** `Noto Sans Bengali` (`@fontsource/noto-sans-bengali` 400, 500, 600, 700), `line-height: 1.72` for clean conjunct legibility.
- **Latin & Numerals:** `Plus Jakarta Sans` (`@fontsource/plus-jakarta-sans` 400–700), `tabular-nums` for amounts (`₹1,500`, `₹2,000`, `₹90,000`), dates, and Notification numbers.
- **Heading Scale:** Responsive `clamp(...)` sizing (`h1`: `clamp(1.65rem, 3.2vw, 2.5rem)`, `h2`: `clamp(1.22rem, 1.9vw, 1.55rem)`), `font-weight: 700`, `--sienna-950` on light canvas and `#ffffff` on dark sienna bands.

---

## 4. Key Layout & Signature Component Patterns

### Floating Glass Pill Header (`Header.astro`)
- Sticky wrapper (`top: 10px`) enclosing a floating rounded `.hdr__bar` (`border-radius: 20px`, `background: rgba(255, 255, 255, 0.94)`, `backdrop-filter: blur(18px)`, `border: 1px solid var(--line)`, warm shadow `0 16px 40px -24px rgba(126, 49, 3, 0.42)`).
- Compact brand mark (`Bharosa Scheme`) + single-row pill links with warm `#fff5dc` hover and `--sienna-900` active pill + compact burnt-orange gradient `"Apply Online ↗"` pill linking `https://bharsha.wb.gov.in/`.
- Responsive mobile drawer (`<= 960px`) and 320px collision safety.

### Poster-Circle Hero & Notification PDF Banner (`GuideShell.astro` + `HomeGuide.astro`)
- Light ivory-white hero canvas (`linear-gradient(180deg, #ffffff 0%, #fffaf2 100%)`) with a right-anchored 3-stop radiant saffron polka-dot poster circle (`#e36a12 -> #cc5406 -> #b24705`, `::before`) ringed by `#ffbb02` saffron and `#ffffff` concentric borders, plus subtle bottom-left polka dot accent (`::after`).
- High-contrast **Notification No. 1277 PDF link box** (`.notice-link`) with subtle pulse indicator (`@keyframes nlpulse`) linking directly to `https://bharsha.wb.gov.in/SKM_C45826112516080.pdf`.
- Bright burnt-orange primary CTAs (`linear-gradient(135deg, #e06a12 0%, #b84905 100%)`) opening `https://bharsha.wb.gov.in/`, clean non-underlined inline text links (`font-weight: 600; color: #b24705`, subtle warm hover tint), and an orbiting conic-gradient **Payout Summary Card** (`.bcard` in bright `#d25a0a -> #b24705 -> #883503`).

### Card Hover & Cursor Spotlight Physics (`.fx`)
- Interactive cards (`.fx`, `.tier-card`, `.track-card`, `.rule-card`, `.s-card`, `.t-item`, `.content-card`) lift smoothly (`translateY(-4px)`), reveal a top orange-gold accent bar (`scaleX(.18 -> 1)`), rotate/scale `.ico` badges (`rotate(-8deg) scale(1.1)`), and track pointer coordinates (`--mx`, `--my`) in `BaseLayout.astro` to render a `260px` warm saffron radial cursor glow (`::after`).

### Animated Connected-Line "How It Works" (`ProcessFlow.astro`)
- Dark burnt-sienna band (`#7e3103` -> `#5a2203`) displaying 4 official GO 1277 workflow stages (`Online / Apnar Sarkar Entry`, `Verification`, `Recommended List`, `Monthly Aadhaar DBT`).
- Desktop (`> 1000px`): Horizontal progress `.track` behind the 4 circular `.node` badges with glowing `.fill` bar and terminal beacon dot; collapses to a vertical left rail on `<= 1000px`.
- Interactive JS behavior: auto-advances active step (`1 -> 2 -> 3 -> 4`) on a gentle timer, highlights completed (`.done`) and active (`.now`) nodes/cards, and **immediately pauses and fills the connecting line up to whichever step card the user hovers or focuses**.

---

## 5. Accessibility, Motion & Verification Guardrails

- **Contrast:** Breadcrumbs, eyebrows, `.lede`, `.meta`, and `.hero-cta-note` inside `.intro-band` use dark espresso/sienna ink (`#4b3a2e`, `#421d08`, `#a84305`) on light cream (`#fff8ec`); dark bands (`.process-band`, `.kpi-panel`, `Footer`) use crisp `#ffffff` and `#ffbb02`/`#fde68a` highlights (`>= 4.5:1`).
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` stops `.bcard` rotation, `.glass-chip` bobbing, `.notice-link` pulse, `.fx` lift, and freezes `ProcessFlow` statically with all 4 steps illuminated.
- **Zero Horizontal Overflow:** Verified across `320px`, `375px`, `768px`, `1265px`, `1440px`, and `1920px`.

# DESIGN.md — Bharosa Scheme Visual System

**Status:** Approved (Modernized Civic Navy & Terracotta Responsive System, owner-requested `2026-11-25`)
**Last updated:** 2026-11-26

This file is the single source of truth for visual implementation. Keep `src/styles/global.css` and component styles aligned with these tokens and rules.

## 1. Design Philosophy

Fast, crisp, high-contrast West Bengal civic reference portal (`BharosaScheme.online`). Built for zero-clutter reading speed (`~3.4 kB` gzipped JS) across `320px` low-res mobiles through `1920px` monitors—pairing a purposeful Civic Navy hero band and warm Terracotta action CTAs with pure `#ffffff` elevated content cards over a clean `#f3f6fa` canvas.

- **Layout:** `1260px` outer container (`--wide`), sticky `60px` single-row header (7 focused nav links above `960px`, compact 2-col drawer below `960px`, collision-free down to `320px`), 2-column Civic Navy hero (`minmax(0, 1fr) 360px` above `1024px`), and 2-column body grid (`minmax(0, 1fr)` main reading column + `300px` utility sidebar above `1080px`, widening to `330px` above `1200px`). Content cards auto-fit available width.
- **Elevation & Separation:** Crisp `1px` slate borders (`--line`, `--line-strong`), restrained `6px`–`10px` radius, white card surfaces over the `--paper` canvas with a soft deep shadow, and zero heavy animation or external UI framework overhead.
- **Sections:** Section headings use a warm tinted band with a `4px` terracotta left rail and no decorative bottom underline.
- **Motion & Hover:** Subtle `150ms` border/background/color transitions on interactive controls, plus a `2px` card hover lift; disabled cleanly under `prefers-reduced-motion: reduce`.

## 2. Colour Tokens (Civic Navy & Terracotta)

| Token | Value | Use |
|---|---|---|
| `--paper` | `#f3f6fa` | Page background canvas |
| `--surface` | `#ffffff` | Cards, tables, FAQ container, sticky header |
| `--surface-2` | `#edf2f8` | Row headers, TOC toggle pill, subtle tinted fills |
| `--navy-950` | `#0b1c33` | Deep civic hero gradient start, footer ground, primary headings |
| `--navy-900` | `#112947` | Active nav pill, table `thead th`, top card accents, timeline rail |
| `--navy-800` | `#1a3b64` | Gradient end / secondary dark surfaces |
| `--line` | `#dce3ec` | Card, table, and divider borders |
| `--line-strong` | `#b8c4d4` | Inputs, card hover borders |
| `--ink-900` | `#0f172a` | Body ink |
| `--ink-700` | `#334155` | Secondary body copy, nav/sidebar links |
| `--ink-500` | `#526074` | Muted metadata, labels |
| `--accent-600` | `#c2410c` | Primary terracotta/saffron CTA, active H2 left bar, links |
| `--accent-700` | `#9a3412` | Hover state for primary buttons & links |
| `--accent-50` | `#fff4ed` | Warm hover tint on sidebar links, status pills |
| `--warn-700` | `#92400e` | Announced / Cabinet-cleared badges & notices |
| `--warn-bg` | `#fffbeb` | Warm notice fill |
| `--danger-700` | `#b91c1c` | Fraud alert card, pending/ineligible notices |
| `--danger-bg` | `#fef2f2` | Fraud alert background |
| `--ok-700` | `#15803d` | Confirmed / eligible status |
| `--ok-bg` | `#f0fdf4` | Positive confirmation background |

## 3. Typography

- **Dual Script Stack (`bn-IN`):** `'Inter', 'Hind Siliguri', 'Noto Sans Bengali', system-ui, sans-serif` — Inter keeps Latin words and numerals crisp while Bengali glyphs fall back to Hind Siliguri; article copy uses `17px`, `1.76` line-height, and a `72ch` measure.
- **English (`en-IN`):** `'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif` — `16.5px` article copy, `1.68` line-height, and a `72ch` measure.
- **Headings:** `h1` `clamp(23px, 2.8vw, 36px)` (`700`), `h2.sec-h` `clamp(20px, 2.2vw, 24px)` (`700`, warm tinted band with a `4px` `--accent-600` left rail and no bottom underline), card `h3` `18px` (`600`).

## 4. Core Components

- **Header:** Sticky `60px` single-row bar with updated navy/saffron monogram, English-labeled 7-link nav on both locales with `#112947` active pill, responsive `বাংলা / English` (`বাং / EN` below `440px`) switcher, and compact 2-column mobile drawer with `44px` menu targets.
- **Hero Band:** Deep Civic Navy gradient (`#0b1c33` → `#1c3f6e`) with light breadcrumbs, amber status eyebrow pill, white `h1`, `.lede`, primary Saffron/White action CTAs, inline date metadata, a frosted right-column **Key Scheme Snapshot** card with six compact label/value rows, and rounded section jump chips.
- **Sidebar (sticky from `1080px`):** `300px` at compact desktop widths, expanding to `330px` above `1200px`; contains the at-a-glance summary, fraud warning, guides, and official portals.
- **Homepage Cards:** Payout cards sit before the reference tables. Applicant-path cards follow the section on older allowance reports. Card bodies use white surfaces, `10px` radius, soft shadow, `18px` headings, and pill-style actions. The primary payout card uses a navy gradient with an amber amount.
- **Footer:** Contrasting dark `--navy-950` footer (`3px` top accent) matching the civic header/hero framing.

## 5. Accessibility & Performance Budget

- Zero heavy JS libraries, skip link first (`a.skip`), `:focus-visible` high-contrast outline (`--accent-500`), WCAG 2.2 AA contrast across dark hero and light cards, `44px` primary touch targets, `overflow-wrap: anywhere` inside narrow content, and zero AdSense/WhatsApp overlay spam.

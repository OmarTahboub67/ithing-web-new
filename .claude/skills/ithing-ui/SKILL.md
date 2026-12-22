---
name: ithing-ui
description: iThing website design system and UI reference. Use for any work on the iThing (أبعاد لتطوير حلول الأعمال الذكية) website - building or changing pages, sections, components, colours, typography, the logo, the English/Arabic (RTL) setup, light/dark themes, the hero map or the partners ribbon.
---

# iThing UI

The approved design for the new iThing website lives in `reference/ithing-remake.html`: a single, self-contained page (HTML, CSS and vanilla JS). It is the visual source of truth. When asked to build a page or section, open the reference, find the matching section, and rebuild it as React components in this Next.js project, matching its look and behaviour. Do not copy the file into the app as-is.

Assets:
- `reference/logo-mark.png` - the official logo mark (no wordmark), for light backgrounds. Transparent centre.
- `reference/logo-mark-dark.png` - the same mark with the black pieces turned near-white, for the dark theme.
- `reference/scripts/build-map.js` - regenerates the hero map paths from Natural Earth data (npm packages `world-atlas` and `topojson-client`).

Copy the logo files into `public/brand/` when first needed.

## Stack conventions

- Next.js App Router, TypeScript (strict), Tailwind CSS, pnpm.
- Routes live under `src/app/[locale]/` with `en` and `ar` locales via next-intl. `<html>` gets `lang` and `dir` (`rtl` for `ar`) from the locale.
- UI text goes in `messages/en.json` and `messages/ar.json`. Page content (services, cases, partners) goes in typed files in `src/content/` and is read only through `src/lib/content/*` functions, so a CMS or backend can replace it later without touching pages.
- Components: `src/components/ui` (primitives), `src/components/layout` (Header, Footer, LanguageSwitch, ThemeToggle), `src/components/sections` (page sections).
- Use `cn()` (clsx + tailwind-merge) for class names. Icons from `lucide-react`, 1.6-1.8 stroke, outline only.

## Design tokens

Put these in `src/styles/globals.css` as CSS variables and map them into Tailwind's theme (e.g. `bg-card`, `text-muted`, `border-line`). Dark mode is a `dark` class on `<html>`, set by the theme toggle, never by the OS. Light is the default.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | #ffffff | #000000 | page background |
| `--ink` | #1d1d1f | #f5f5f7 | main text |
| `--muted` | #6e6e73 | #a1a1a6 | secondary text |
| `--line` | #e3e3e8 | #2c2c2e | borders, dividers |
| `--card` | #f5f5f7 | #161617 | grey sections and cards (alternate with white) |
| `--surface` | #ffffff | #232325 | raised items on grey: pins, partner cards, inputs |
| `--red` | #c8102e | #e8364a | the only accent: buttons, highlights, key numbers |
| `--tile` | #e6e6ea | #3a3a3c | soft dividers |
| `--pic` | #e8e8ed | #232325 | image placeholders |
| `--frame` | #c7c7cc | #48484a | thin outline drawings |
| `--pat` | #d9d9de | #2f2f31 | logo outline pattern |
| `--dash` | #d2d2d7 | #3a3a3c | dashed placeholder borders |
| `--land` | #e3e3e8 | #29292b | map land |
| `--hl` | #f6cfd5 | #5a1a24 | map highlight for Jordan and UAE (with a thin `--red` stroke at 55% opacity) |

Rules from the client:
- Apple-like light look: white and light grey (#f5f5f7). No dark bands or dark components in the light theme.
- Red is the only accent colour. No gradients, no purple, teal or other hues.
- No 8-point star motif anywhere. Decorative patterns use a light outline of the logo shape only.

## Typography

Load with `next/font/google`:
- IBM Plex Sans (400, 500, 600, 700) - English text.
- IBM Plex Sans Arabic (400, 500, 600, 700) - Arabic text; switch the body font when `lang="ar"` and use line-height 1.75.
- Quicksand (500, 600) - the "iThing" wordmark only.

Headings weight 600, line-height 1.08 (1.25 for Arabic). Section titles `clamp(30px, 4vw, 46px)`, hero title `clamp(38px, 5.4vw, 66px)`. Body 16px, lead text 17px in `--muted`, max ~60ch.

## Layout

- Full-width bands with `padding-block: clamp(48px, 7vw, 104px)` and inline padding `max(5vw, 16px)`; content max-width 1240px.
- Sections alternate white (`--bg`) and grey (`--card`).
- Section header: two columns (title left, lead right), stacking below 760px.
- Radius: cards 18-24px, hero panel 28px, buttons and pills fully rounded.
- Buttons: 46px tall pills. Primary = red fill, white text. Secondary = 1px `--ink` border.
- Visible focus: 2px `--red` outline, 3px offset. Respect `prefers-reduced-motion` (no animation).

## RTL and language

- Use logical utilities only: `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `border-s`. Never left/right for layout.
- Flip directional arrows with `rtl:` (→ becomes ←).
- Phone numbers, emails and tech names keep `dir="ltr"`.
- The header shows the wordmark plus the full Arabic name "أبعاد لتطوير حلول الأعمال الذكية" (Arabic font, muted, divider before it), hidden below 1180px.
- Every string must exist in both `en.json` and `ar.json`. The Arabic in the reference was machine-written: flag it for native review.

## Components (match the reference)

**Header** - sticky, translucent `--bg`, bottom border. Logo mark (36px) + "iThing" in Quicksand with a red "!" + Arabic name. Nav: Services, How we work, Work, Partners, Contact. Then theme toggle (40px round, moon/sun icon), language pill ("العربية" / "English"), red "Book a call" pill. Nav hides below 860px.

**Logo** - always the PNG from `reference/`, never redrawn. Show `logo-mark.png` in light and `logo-mark-dark.png` in dark.

**Theme toggle** - icons cross-fade with rotate and scale (0.5s, slight overshoot); the new theme spreads as a circle from the button using the View Transitions API (`clip-path: circle()` on `::view-transition-new(root)`, 550ms). Instant switch with reduced motion or no API support. Save choice in localStorage; apply it in a blocking inline script in `<head>` to avoid a flash.

**Hero** - two columns: kicker ("Smart business solutions since 2016" with a small red diamond), title "Building tomorrow's systems, from Amman to Dubai.", lead, primary and secondary buttons. Right: square `--card` panel (radius 28px) holding the map.

**Hero map** - Natural Earth country outlines (Mercator, lon 31-60°, centred at lat 28.6°) as SVG paths, land in `--land` with `--card` borders, Jordan and UAE in `--hl` with a thin red stroke. A dotted red quadratic arc from Amman (35.93E, 31.95N) to Dubai (55.27E, 25.20N) whose dots flow slowly toward Dubai. The logo mark (84px) sits at the arc's highest point, with the arc masked out behind it. Pins: white `--surface` bubbles above each city with a small pointer and a red dot on the exact location; text "Amman / Headquarters", "Dubai / UAE office" (Arabic: عمّان / المقر الرئيسي، دبي / مكتب الإمارات). No other text on the map. Pins positioned with physical left/top percentages so they stay correct in RTL. Keep the panel square on all screens. Reuse the paths from the reference or regenerate with `reference/scripts/build-map.js`.

**Stats band** - grey band, four figures (100+ clients, 100+ projects, 10+ years, 2 offices) with the "+" in red and a left divider.

**Services** - 3 × 2 grid joined by 1px `--line` gaps inside one rounded container. First card solid red with white text; others `--card`, hover to `--bg`. Each: outline icon, title, short text, "Discuss this →".

**How we work** - grey band, four steps (Discover, Design, Build, Support) with 56px round icon dots joined by a dashed line; the last dot red.

**Selected work** - three case cards: image area (`--pic` with the logo outline pattern) and an industry pill, then a red result metric, title and one line. Cards use a dashed `--dash` border while they are placeholders.

**Partners ribbon** - grey band, one row of large cards (380px wide, 72px logo slot, name + sector) scrolling continuously (70s loop, duplicated track), edge fade mask, pauses on hover/focus, reversed in RTL, static and scrollable with reduced motion. Partner logos go in the slot once approved; until then show initials.

**Contact** - form card (name, email, phone optional, interest select, message; inline validation messages in the current language) next to Amman and Dubai office cards showing live local time via `Intl.DateTimeFormat`, plus WhatsApp and email buttons.

**Footer** - grey, logo + nav (Services, Work, Partners, LinkedIn) + copyright in the current language.

## Content status

Placeholders that need real data before launch: partner names and logos (currently sample Jordanian/UAE organisations), case studies, the Dubai office address, and confirmed stats. Never invent testimonials, results or client claims.

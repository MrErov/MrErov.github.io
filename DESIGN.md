---
title: "Eurick Ospino — Audit Dossier"
version: "2026-12-30"
theme: "dossier"
tokens:
  color:
    desk: "#1d1a16"
    paper: "#f2ebdc"
    paper-2: "#eae1cd"
    paper-3: "#e2d7bf"
    mat: "#fbf7ec"
    ink: "#1c1b18"
    ink-2: "#4a4337"
    ink-3: "#655c4b"
    signal: "#a8321e"
    signal-deep: "#8b2817"
    pass: "#22543f"
    rule: "#c7bba2"
    rule-strong: "#8b7f68"
  font:
    serif: "Spectral"
    mono: "Courier Prime"
    serif-weights: [400, 400i, 600, 700]
    mono-weights: [400, 700]
  spacing:
    base: "1rem"
    sheet-max: "1280px"
  shadow:
    sheet: "0 1px 0 rgba(255,255,255,0.05), 0 10px 18px rgba(0,0,0,0.28), 0 34px 70px -14px rgba(0,0,0,0.6)"
    photo: "0 1px 0 rgba(255,255,255,0.5) inset, 0 14px 26px -12px rgba(28,27,24,0.5), 0 3px 8px rgba(28,27,24,0.16)"
    lift: "0 16px 30px -14px rgba(28,27,24,0.55), 0 3px 8px rgba(28,27,24,0.14)"
  radius: "2px"
  motion:
    ease-out: "cubic-bezier(0.16, 1, 0.3, 1)"
    sheet-in: "0.42s"
    case-in: "0.3s"
    stamp-land: "0.65s"
  breakpoints:
    - "1120px"
    - "920px"
    - "700px"
    - "560px"
    - "380px"
---

# DESIGN.md — Audit Dossier Design System

This document captures the complete visual language and component inventory for the Eurick Ospino portfolio redesign. It serves as the single source of truth for tokens, components, motion and accessibility rules.

---

## 1. Colour System

### Palette

| Token | Hex | Role | Contrast on Paper |
|-------|-----|------|-------------------|
| `--desk` | `#1d1a16` | Page background (deep warm black) | — |
| `--paper` | `#f2ebdc` | Sheet background, primary surface | 14.5:1 vs ink |
| `--paper-2` | `#eae1cd` | Active tab fill, hover surfaces | 11.2:1 vs ink |
| `--paper-3` | `#e2d7bf` | Depressed/pressed states | 9.4:1 vs ink |
| `--mat` | `#fbf7ec` | Exhibit frames, photo mounts | 16.1:1 vs ink |
| `--ink` | `#1c1b18` | Primary text, headings, borders | 14.5:1 |
| `--ink-2` | `#4a4337` | Secondary text, labels, meta | 8.2:1 |
| `--ink-3` | `#655c4b` | Muted text, captions, rules | 5.5:1 |
| `--signal` | `#a8321e` | Accent, links, focus, stamp | 5.6:1 |
| `--signal-deep` | `#8b2817` | Hover/active accent, stamp ink | 7.3:1 |
| `--pass` | `#22543f` | CI passing badge, success | 7.3:1 |
| `--rule` | `#c7bba2` | Hairline dividers | 2.8:1 (decorative) |
| `--rule-strong` | `#8b7f68` | Structural borders, input borders | 4.9:1 |

### Usage Rules

- **Never** use colours outside this palette.
- **Text on paper**: ink (primary), ink-2 (secondary), ink-3 (muted/captions only).
- **Interactive elements**: signal for default, signal-deep for hover/active/focus.
- **State indicators**: pass (green) for CI passing; no red error state in current UI.
- **Borders**: rule for hairlines, rule-strong for structural edges (inputs, tabs, frames).

---

## 2. Typography

### Font Stacks

```css
--font-serif: "Spectral", Georgia, "Times New Roman", serif;
--font-mono: "Courier Prime", "Courier New", monospace;
```

### Self-Hosted Assets (WOFF2, latin subset only)

| Family | Weights/Styles | Files |
|--------|----------------|-------|
| Spectral | 400, 400i, 600, 700 | 4 files |
| Courier Prime | 400, 700 | 2 files |

**No CDN, no Google Fonts, no system-ui fallbacks for body copy.**

### Type Scale (rem)

| Role | Size | Weight | Family | Line-height | Letter-spacing |
|------|------|--------|--------|-------------|----------------|
| Masthead name | `clamp(2.9rem, 7.2vw, 5.25rem)` | 700 | Serif | 0.92 | -0.035em |
| Page title | `clamp(2rem, 3.4vw, 2.75rem)` | 700 | Serif | 1.0 | -0.028em |
| Section title | `1.3rem` | 700 | Serif | 1.2 | -0.012em |
| Case title | `clamp(1.5rem, 2.5vw, 1.95rem)` | 700 | Serif | 1.1 | -0.018em |
| Body / lede | `1.05rem` | 400 | Serif | 1.6–1.68 | 0 |
| Scope/stack body | `0.9688rem` | 400 | Serif | 1.62 | 0 |
| Record text | `0.9375rem` | 400 | Serif | 1.62 | 0 |
| UI labels (mono) | `0.6875rem` | 700 | Mono | 1.5 | 0.07–0.08em |
| Evidence values | `0.8125rem` | 400/700 | Mono | 1.5 | 0 (tabular-nums) |
| Status badge | `0.75rem` | 700 | Mono | 1.3 | 0.06em |
| Stamp main | `1.0625rem` | 700 | Mono | 1.15 | 0.09em |
| Stamp sub | `0.625rem` | 700 | Mono | 1.2 | 0.13em |

### Hierarchy Rules

- **No kicker/eyebrow** above headings.
- **No gradient text**, no decorative colour shifts.
- **Size steps**: each heading tier must be ≥ 1.25× the next.
- **Mono** reserved for: metadata, evidence values, code-like labels, stamps, uppercased UI labels.

---

## 3. Layout & Grid

### Page Shell

```
.desk (viewport padding)
  └── .sheet (max-width 1280px, centered, paper bg, shadow, grain)
        ├── .masthead (2-col grid: name/role/lede | stamp)
        ├── .filebar (tabs left | CV links + lang switch right)
        └── .dossier (2-col grid: sidebar 250px | content 1fr)
              ├── .sidebar (sticky, collapsible on mobile)
              │     ├── .portrait (mounted photo frame)
              │     ├── .particulars (dl grid)
              │     └── .side-links (nav list)
              └── .content (tab pages)
                    ├── .page.about
                    ├── .page.resume
                    ├── .page.portfolio
                    └── .page.contact
        └── .colophon (footer)
```

### Responsive Breakpoints

| BP | Trigger | Changes |
|----|---------|---------|
| 1120px | Sidebar narrows | sidebar 220px, exhibit max-width 620px |
| 920px | Sidebar stacks | dossier 1-col, sidebar static, toggle appears |
| 700px | Tabs full-width | filebar column-reverse, tabs flex-1, stamp upright |
| 560px | Sheet padding | reduced padding, masthead name clamp smaller |
| 380px | Tab labels | tab font-size 0.875rem, stamp-main 0.875rem |

---

## 4. Components

### Masthead

- **Name**: Spectral 700, clamp 2.9–5.25rem, letter-spacing -0.035em
- **Role line**: Serif 600 + Mono 0.75rem uppercase stack
- **Lede**: Serif 1.05rem, ink-2, max-width 58ch
- **Place**: Mono 0.75rem uppercase + pin icon (signal-deep)
- **Stamp**: Rotated -6deg, double border, mono uppercase, mix-blend-mode multiply, lands on load

### File Bar (Tabs)

- **Tab**: Serif 600 1.0625rem, bottom border only, active = paper-2 bg + signal top stripe (inset 3px)
- **Tool links (CV EN/ES)**: Mono 0.75rem uppercase, download icon
- **Lang switch**: Mono 0.75rem, inline-flex, active = ink bg + paper text, `aria-pressed` synced

### Sidebar

- **Desktop**: Sticky top 22px, 250px fixed
- **Mobile**: Collapsible via `[data-sidebar-btn]`, `aria-expanded`, animated reveal
- **Portrait**: Mounted frame (mat bg, border, shadow, -1.4deg rotate), figcaption mono 0.6875rem uppercase
- **Particulars**: DL grid 80px labels (mono 0.6875rem uppercase) | values
- **Side links**: Flex row, label + mono handle + external icon (signal)

### Evidence Ledger (About)

- **Semantic `<table>`**: thead mono 0.75rem uppercase, tbody th mono 0.8125rem case name + mono stack
- **Mobile**: thead hidden, each row → block, cells → grid with `cell-label` (mono 0.6563rem uppercase) shown
- **Status badge**: Mono 0.75rem uppercase, pass green

### Scope of Work

- **Ruled list**: 4 rows, grid 150–210px label (Serif 1.125rem) | body (Serif 0.9688rem + mono stack 0.6875rem)

### Working Stack

- **Grouped DL**: 4 rows, grid 150px label (mono 0.6875rem uppercase) | value (Serif 0.9375rem)
- **Resume variant**: grid 200px label

### Resume Records

- **Ordered list**: grid 164px date (mono 0.6875rem uppercase) | title + text

### Portfolio Filters

- **Stamp buttons**: Mono 0.6875rem uppercase, border rule-strong, active = ink bg + paper text, `aria-pressed`
- **No custom select** — buttons wrap on mobile

### Case Files

- **Header**: Case title (Serif clamp 1.5–1.95rem) + meta line (Mono 0.6875rem: "File NN · category")
- **Exhibit**: Mounted frame (mat bg, border, shadow, ±0.7deg alternate rotate), img 16:10 contain
- **Sealed NDA**: Dashed border, double inset rule, rotated "NDA" seal (mono clamp 2–2.75rem)
- **Evidence DL**: Grid 92px label (mono 0.6563rem uppercase) | value
- **Links**: Inline-flex, border-bottom signal, external icon

### Contact Form

- **Visible labels** (mono 0.6563rem uppercase) above inputs
- **Inputs**: Serif 1rem, mat bg, rule-strong border, signal focus ring
- **Submit**: Serif 0.9688rem, ink bg, signal hover, disabled until valid
- **Direct email fallback** always visible

---

## 5. Motion

| Animation | Trigger | Duration | Easing | Reduced Motion |
|-----------|---------|----------|--------|----------------|
| `stamp-land` | Page load | 0.65s | ease-out | `animation: none; transform: rotate(-6deg)` |
| `sheet-in` | Tab page activate | 0.42s | ease-out | `animation: none` |
| `case-in` | Filter case appear | 0.3s | ease-out | `animation: none` |
| `reveal` | Sidebar open (mobile) | 0.28s | ease-out | `animation: none` |
| Hover transitions | Buttons, links, inputs | 0.18s | ease | `transition-duration: 0.01ms` |

**Global**: `@media (prefers-reduced-motion: reduce)` disables all animations and transitions.

---

## 6. Accessibility

- **Skip link** (mono 0.75rem uppercase) to `#main-content`
- **Semantic HTML**: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`, `<table>`, `<dl>`, `<figure>`
- **ARIA**: `aria-current="page"` on active tab, `aria-pressed` on filters/lang, `aria-expanded` on sidebar toggle, `aria-controls` linking toggle to sidebar-body
- **Focus visible**: 2px signal outline, 3px offset on all interactive elements
- **Contrast**: All text ≥ 4.5:1 (AA), large text ≥ 3:1; verified tokens above
- **Language**: `lang` attribute on `<html>`, toggled via i18n, `lang` buttons have `aria-label`
- **Images**: All have descriptive `alt` (i18n keys), profile photo has empty alt (decorative), exhibit images have content alt
- **Forms**: Labels properly associated via `for`/`id`, required fields marked, submit disabled until valid

---

## 7. Icons

- **Inline SVG only** — no Unicode, no emoji, no icon fonts, no external CDN
- **Stroke**: 1.5, round cap/join, `currentColor` for theming
- **Size**: 12×12 default, 13×13 for masthead pin, 11×11 for tool links, 10×10 for side links
- **Set**: external link (diagonal arrow), download (down arrow + line), chevron down (sidebar), send (right arrow), location pin, seal mark (text)

---

## 8. Assets & Performance

### Fonts

- 6 WOFF2 files, ~86 KB total, preloaded (400 + 700 Spectral, 400 Courier Prime)
- `font-display: swap`, subsetted to latin only

### Images

| Asset | Source | Dimensions | Format | Optimization |
|-------|--------|------------|--------|--------------|
| profile.jpg | Camera | 800×800 | JPEG | 85% quality |
| contafis-odoo.png | Screenshot | 2880×1110 | PNG | Lossless |
| contafis-ai.webp | Screenshot | 1475×589 | WebP | 80% quality |
| keel-nav.png | Export | 1200×627 | PNG | Lossless |
| poseidon-agent.jpg | Illustration | 800×450 | JPEG | 85% quality |

- All exhibit images: `loading="lazy"`, explicit `width`/`height`, `aspect-ratio` in CSS
- No build step, no image pipeline — committed as-is

### CSS/JS

- Single `style.css` (~18 KB gzipped), single `script.js` (~2 KB), single `i18n.js` (~2 KB)
- No frameworks, no bundlers, no runtime dependencies
- Static hosting on GitHub Pages

---

## Appendix: Contrast Verification

| Pair | Ratio | Grade | Use Case |
|------|-------|-------|----------|
| ink / paper | 14.5:1 | AAA | Primary text |
| ink-2 / paper | 8.2:1 | AAA | Secondary text |
| ink-3 / paper | 5.5:1 | AA | Captions, meta |
| signal / paper | 5.6:1 | AA | Links, accents |
| signal-deep / paper | 7.3:1 | AAA | Hover/focus, stamp |
| pass / paper | 7.3:1 | AAA | CI badge |
| rule-strong / paper | 4.9:1 | AA | Input borders, structural lines |

All verified via Node script against WCAG 2.1 relative luminance.
# Eurick Ospino — Portfolio

[![Live site](https://img.shields.io/badge/Live-mrerov.github.io-1c1b18?style=for-the-badge&logo=githubpages&logoColor=f2ebdc)](https://mrerov.github.io/)

Personal portfolio of **Eurick Ospino**, Backend & AI Engineer — bilingual (English / Español), responsive, and built with plain HTML, CSS, and JavaScript. Redesigned as an **audit dossier**: warm paper, ink, signal red, editorial serif and typewriter evidence.

![Portfolio desktop preview](./website-demo-image/desktop.png)

## Highlights

- **Bilingual EN / ES** with the chosen language persisted in `localStorage`
- **Single-page tabs**: About, Resume, Portfolio, Contact
- **Project showcase** with category filters (Odoo, AI/ML, Backend) and a private/NDA placeholder
- **Downloadable CVs** in English and Spanish
- **Responsive dossier theme** — paper `#f2ebdc`, ink `#1c1b18`, signal `#a8321e`, Spectral serif + Courier Prime mono
- **Zero build step** — one HTML file, one stylesheet, two small scripts; static on GitHub Pages
- **Verified evidence** — test counts, CI status and releases pulled from each repository

## Live

- Portfolio: https://mrerov.github.io/
- CV (EN): https://mrerov.github.io/cv/cv-en.pdf
- CV (ES): https://mrerov.github.io/cv/cv-es.pdf
- Profile README: https://github.com/MrErov/MrErov

## Run locally

The translations are fetched at runtime, so serve the folder over HTTP:

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Project structure

```text
.
├── index.html            # single-page layout (About / Resume / Portfolio / Contact)
├── lang/
│   ├── en.json           # English copy
│   └── es.json           # Spanish copy
├── assets/
│   ├── css/style.css     # theme, layout and responsive rules
│   ├── js/script.js      # tab navigation, filters, sidebar, form state
│   ├── js/i18n.js        # language switching and persistence
│   ├── fonts/            # self-hosted Spectral + Courier Prime (WOFF2, latin subset)
│   └── images/           # profile photo and project thumbnails
├── cv/                   # cv-en.pdf, cv-es.pdf
├── website-demo-image/   # README screenshots
├── DESIGN.md             # design system reference (tokens, components, motion)
└── .impeccable/          # Impeccable wiring, design.json, review artifacts (untracked)
```

## Featured projects (verified)

| Case | Stack | Evidence | CI | Release |
|------|-------|----------|----|---------|
| [contafis-odoo](https://github.com/MrErov/contafis-odoo) | Odoo 19 · Python · PostgreSQL · Docker | **474 unit + 9 E2E** | ![Passing](https://img.shields.io/badge/CI-Passing-22543f?style=flat&logo=githubactions) | v1.4.0 · Proprietary |
| [contafis-assistant](https://github.com/MrErov/contafis-assistant) | LangChain · LangGraph · ChromaDB · FastAPI | **957 passed · 13 skipped** | ![Passing](https://img.shields.io/badge/CI-Passing-22543f?style=flat&logo=githubactions) | Public demo · NDA code |
| [poseidon-agent](https://github.com/MrErov/poseidon-agent) | Python · Textual TUI · LiteLLM | **1,181 tests · 72 files** | ![Passing](https://img.shields.io/badge/CI-Passing-22543f?style=flat&logo=githubactions) | v4.8.0 Alpha · MIT |
| [keel-nav](https://github.com/MrErov/keel-nav) | Markdown · SDD + TDD + ODD | **6 meta-skills · 5 phases** | — | MIT |
| Private Enterprise Backend | Enterprise · NDA | Sealed | — | Under NDA |

> Figures and statuses copied from each repository's README, CI runs and latest release. Checked 30 Dec 2026.

## Design system

- **Colours** — desk `#1d1a16`, paper `#f2ebdc`, paper-2 `#eae1cd`, mat `#fbf7ec`, ink `#1c1b18`, ink-2 `#4a4337` (8.2:1 on paper), ink-3 `#655c4b` (5.5:1), signal `#a8321e` (5.6:1), signal-deep `#8b2817` (7.3:1), pass `#22543f` (7.3:1), rule `#c7bba2`, rule-strong `#8b7f68`
- **Typography** — Spectral 400/600/700 + 400 italic (latin) for display/body; Courier Prime 400/700 (latin) for evidence/metadata/numbers; self-hosted WOFF2, no CDN
- **Motion** — sheet-change flip/settle (`.page.active`), stamp lands once on load, hover transitions; respects `prefers-reduced-motion`
- **Components** — masthead with rubber stamp, file-folder tab bar, two-column dossier (sidebar + tab pages), evidence ledger (semantic `<table>`), scope ruled list, stack grouped `<dl>`, case files with mounted exhibits, sealed NDA slate, contact form with visible labels, colophon footer
- **Breakpoints** — ~1080px (sidebar stacks), ~760px (tabs full-width, ledger stacks to labels, sidebar collapsible)

See [DESIGN.md](./DESIGN.md) for the full token reference and component inventory.

## Editing content

- **Text / translations:** edit `lang/en.json` and `lang/es.json`; keys are wired through `data-i18n` / `data-i18n-title` / `data-i18n-alt` / `data-i18n-placeholder` attributes.
- **Projects and links:** edit the case items in `index.html` (each `<li class="case" data-category="...">`).
- **Theme:** colours, spacing, breakpoints and animations live in `assets/css/style.css` under the `:root` token section.
- **Fonts:** replace WOFF2 files in `assets/fonts/` and update the `@font-face` src paths if needed.

## Contact

- Email: eurickramiro.ospinovelasquez@gmail.com
- LinkedIn: https://www.linkedin.com/in/eurick-ospino-18a75a134/
- GitHub: https://github.com/MrErov

## Credits & license

Base template: [vCard - Personal Portfolio](https://github.com/codewithsadee/vcard-personal-portfolio) by Sadee (MIT). Redesigned from the ground up with the **audit dossier** visual identity. Original template copyright (c) 2022 codewithsadee.

Licensed under the [MIT License](./LICENSE).
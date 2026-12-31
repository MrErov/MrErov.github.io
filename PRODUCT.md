# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters, hiring managers, and prospective clients evaluating Eurick Ospino for remote Backend, AI, and DevOps roles or freelance work. They usually arrive from GitHub or LinkedIn and scan on desktop or phone for role fit, proof, and a CV/contact path. Inferred from the portfolio copy; confirmed indirectly by the owner's answer to preserve content and function.

## Product Purpose

A bilingual (EN/ES) static portfolio at mrerov.github.io plus a companion GitHub profile README that present Eurick's backend, Odoo, and AI engineering work. Success: a visitor understands the role fit within seconds, sees concrete project evidence, and opens a CV, project repository, or contact route.

## Positioning

Evidence-first engineering: fiscal Odoo modules, a RAG fiscal assistant, and an agent methodology/runtime, each backed by public repositories, CI, and explicit test counts. The portfolio shows receipts (suites, versions, licenses, links) instead of generic skill percentages or unsupported claims.

## Operating Context

Static GitHub Pages site served over HTTP with no build step. Plain HTML, CSS, and vanilla JavaScript; translations are fetched from `lang/en.json` and `lang/es.json`. The GitHub profile README lives outside this repo in `../Readme/README.md` and must be copied to `MrErov/MrErov` to publish.

## Capabilities and Constraints

- Single-page tabs: About, Resume, Portfolio, Contact.
- EN/ES language switch with `localStorage` persistence; every copy key must exist in both `lang/en.json` and `lang/es.json`.
- Portfolio category filters (All, Odoo, AI/ML, Backend), including a private/NDA entry with no public link.
- CV downloads: `cv/cv-en.pdf` and `cv/cv-es.pdf`.
- Contact form posts to `https://formspree.io/f/your-form-id` (unconfigured placeholder; direct email is the working fallback).
- No package manager, bundler, or framework. Must stay deployable as static files on GitHub Pages.
- Must work on desktop (~1384px wide) and mobile (390px).
- Unused vCard template assets (`index.txt`, `assets/images/project-*`, `blog-*`, `avatar-*`, etc.) remain on disk; do not rely on them.

## Brand Commitments

- Name and roles: Eurick Ospino — Backend & AI Engineer / Ingeniero Backend & IA; `mrerov` on GitHub.
- Bilingual EN/ES parity; existing project descriptions, roles, dates, certifications, and contact links are factual and must not be invented beyond repository evidence.
- Owner-confirmed direction (2026-12-30 answers): **Dossier de auditoría** — "Papel cálido, tinta, acento señal (naranja/rojo), serif editorial y mono para evidencia. Cada proyecto se lee como un expediente con tests, decisiones y enlaces." Scope: README + portfolio. Preserve content and functions, replace the visual layer.
- The GitSkins template look and the vCard dark/cyan theme are anti-references.

## Evidence on Hand

Fetched 2026-12-30 from GitHub repositories, READMEs, releases, and Actions:

- **contafis-odoo**: Odoo 19 fiscal, parafiscal, and document module for Venezuela; 474 backend tests + 9 Playwright E2E; CI and E2E green; latest release v1.4.0; proprietary license; multi-company, SENIAT calendar, ISLR, IVA, alerts, AI invoice digitization, Discuss bot.
- **contafis-assistant**: RAG fiscal assistant (LangChain, LangGraph, ChromaDB, FastAPI); README reports 957 passed and 13 skipped tests; CI green; public demo, production code under NDA; proprietary license.
- **poseidon-agent**: local-first phase-governance CLI for coding agents; v4.8.0 Alpha, MIT, PyPI, Textual TUI; 1,181 test functions across 72 test files; CI green on 2 OS × 4 Python versions; demo at https://poseidon-agent.apposters.com/.
- **keel-nav**: harness-agnostic 5-phase protocol (SDD + TDD + ODD + EGM), 6 pure-Markdown meta-skills, MIT.
- Live site and CVs: https://mrerov.github.io/, `cv/cv-en.pdf`, `cv/cv-es.pdf`.
- Assets: `assets/images/profile.jpg` (portrait), `assets/images/projects/*` (project screenshots), `website-demo-image/*` (README captures).
- No testimonials, customer logos, pricing, or commercial benchmarks exist; do not fabricate.

## Product Principles

- Prove, don't claim: every numeric claim traces to a repository README, CI run, or release.
- Evidence sits next to the decision it supports (project, CV link, contact action).
- Same truth in both languages; translations are not decoration.
- A visible NDA/private boundary is part of the story, not hidden.
- Keep delivery simple: static files, no build step, no new dependencies.

## Accessibility & Inclusion

- Keyboard-operable tabs, filters, language switch, sidebar toggle, and form.
- Visible focus rings, semantic headings and landmarks, accessible names on icon-only links.
- Text contrast meets WCAG AA on the paper/ink palette; honor `prefers-reduced-motion`.

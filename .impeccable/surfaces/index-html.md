---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface brief — Portfolio site + profile README

- Mode: Experience (the work leads; a recruiter scans to verify fit and evidence)
- Primary target: `index.html` (related: `../Readme/README.md`, `README.md`)
- Audience and job: recruiters, hiring managers, and clients evaluating Eurick Ospino for remote Backend / AI / DevOps roles. They need role fit in seconds, project evidence tied to repositories, and a clear path to CV or contact.
- Success: open the portfolio from GitHub or LinkedIn, understand the evidence-first positioning immediately, scan case files and verify tests/releases/CI, then open a repo, demo, CV, or email.
- Constraints: static GitHub Pages, no build step, no new runtime dependencies; keep EN/ES parity, tabs, filters, sidebar toggle, CV links, NDA project, and the contact form (placeholder Formspree endpoint); verified facts only (474 backend + 9 E2E tests, 957 passed / 13 skipped, 1,181 test functions / v4.8.0, 6 keel-nav meta-skills).

## Direction contract

THESIS: The portfolio is a working audit dossier, not a dark card template: warm file paper, ink, signal-red stamps, editorial serif and typewriter evidence, with each project presented as a case file carrying its tests, decisions, and links.
OWN-WORLD: Paper stock `#f3ecdd` on a dark umber desk `#27231e`, ink `#1c1b18`, signal `#b33a24`, verified green `#255a47`; 1px rules, file-divider tabs, rubber stamps, mounted photo with corner tabs, ruled evidence ledger; Spectral for display and reading, Courier Prime for evidence and metadata; 0–2px corners, soft paper shadows only.
STORY: Within seconds the visitor sees who Eurick is, that he is open to remote roles, and a ledger of public evidence; they scan the About proof table, read each project as a case file with tests and links, then download a CV or contact him.
FIRST VIEWPORT: A paper dossier sheet on a dark desk: masthead with "Eurick Ospino" at display scale (clamp 3rem–5.25rem), role summary, red "Open to remote" rubber stamp at right; below it file tabs (About, Resume, Portfolio, Contact), EN/ES stamp toggle and CV download links; left rail has the mounted portrait and particulars; the main column opens with "About me" and the Evidence ledger table listing projects, test counts, CI status, release, and repo links. Primary action: open the evidence/repo links or download CV.
FORM: #1 in the ordered list — official audit dossier / case file built from document grammar; pinned by the owner's answer, seed: none (pinned) "Dossier de auditoría (Recommended): Papel cálido, tinta, acento señal (naranja/rojo), serif editorial y mono para evidencia. Cada proyecto se lee como un expediente con tests, decisiones y enlaces."
Signature interaction: section change flips to a new sheet (brief paper-settle rise with blur, reduced-motion honored); the availability stamp lands once on load; project stamps sit slightly off-axis as objects on paper; links are inked with signal-red underlines.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Unresolved

- Contact form endpoint stays `https://formspree.io/f/your-form-id`; direct email is the working path. The owner must supply the real Formspree ID before launch.
- Profile README lives in `../Readme/` (not a git repo) and needs to be copied to `MrErov/MrErov` with any SVG hero assets.

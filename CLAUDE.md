# Matt Leete — Portfolio (mattleete.github.io)

Personal portfolio site. Static HTML/CSS/JS built by **Eleventy** (`src/` → `_site/`), deployed to **GitHub Pages by GitHub Actions** on every push to `main`. Copy is editable in a git-backed CMS (Decap, at `/admin/`). Current status and next steps: `PLAN.md`.

- **Live:** https://mattleete.github.io  ·  **Repo:** https://github.com/mattleete/mattleete.github.io
- **Custom domain / other live product:** the Occypicks project lives at https://occypicks.com (separate repo).

## Repository layout

```
├── src/                  ← PUBLIC. Eleventy input; everything here ends up on the live site. Live pages + assets ONLY.
│   ├── index.njk  +  _data/home.yml          home (hero words + Work/Fun/About cards come from home.yml)
│   ├── about.md · cv.md · contact.md        About / CV / Contact — front-matter content, rendered by
│   │                                        _includes/layouts/{about,cv,contact}.njk to the same .html URLs
│   ├── matt-leete-cv.pdf                   downloadable CV
│   ├── case-studies/*.md                    case studies — Markdown + front matter, rendered by
│   │                                        _includes/layouts/case-study.njk → portfolio-case-study-<slug>.html
│   ├── _includes/layouts/                  base.njk (head/nav/footer) · case-study.njk · about/cv/contact.njk
│   ├── _data/site.yml                      name, links, nav, case-study password
│   ├── admin/                              Decap CMS (index.html + config.yml) — login via tools/decap-oauth
│   ├── assets/            CODE: design-system.css, case-study.css, about/cv/contact/home.css, theme.js, home.js
│   ├── images/            MEDIA: images/occypicks/…, og-image.jpg
│   └── src.11tydata.js    keeps flat .html URLs (no /pretty/ paths)
├── _site/                ← BUILD OUTPUT (gitignored). Never edit; never commit.
├── .eleventy.js  +  package.json     Eleventy config
├── .github/workflows/pages.yml       build + deploy to Pages
├── design-source/        ← INTERNAL (not served). Design system source of truth.
│   ├── tokens.json                         colours / type / spacing tokens
│   ├── style-guide.html, usage-guide.html, figma-naming-guide.html
│   └── case-studies/     original .pages source docs
├── archive/              ← INTERNAL (not served). Superseded/old work, kept for reference.
├── .claude/skills/portfolio-design/        the design-system skill (see below)
├── PLAN.md               current status, next up, open + locked decisions, gotchas (history → archive/)
└── HOUSEKEEPING.md       repo-structure conventions + best-practice notes
```

**Golden rule:** only finished, linked pages + their assets go in `src/` — it's all public. Drafts, notes, and source belong in `design-source/` or `archive/`, never `src/`.

## Design system (must follow)

Load the **`portfolio-design` skill** before creating or editing any page — it carries the tokens, taste rules, and layout patterns. In short:
- Every page links `assets/design-system.css`; never hardcode colours/sizes — use its CSS variables.
- Dark mode is first-class (`data-theme` on `<html>`, driven by `assets/theme.js`); test light AND dark.
- Responsive is required (breakpoint `max-width: 768px`).
- Aesthetic: minimal / editorial — monochrome + one electric-blue accent, Instrument Sans, generous whitespace. Signature mesh-gradient background (same in light and dark) + hero ring animation.
- Tokens source of truth: `design-source/tokens.json`.

## Working with git (important — we had a divergence incident)

This repo may be edited from **more than one place/session**. To avoid duplicate work and merge pain:
1. **`git fetch origin` at the start of every session and before starting new work.** If `git log HEAD..origin/main` is non-empty, reconcile before building anything.
2. **Push after each committed milestone** — don't let commits pile up locally.
3. **Ask before pushing** (user preference), but **fetch freely** without asking.
4. Never force-push. On divergence, **merge** (keep both histories).

## Preview & deploy

- **Preview locally:** `npm install` once, then `npm run serve` → http://localhost:8080/ (live-reloads on edit).
- **Build only:** `npm run build` → `_site/`.
- **Deploy:** push to `main`; the Pages workflow builds and deploys (~1–2 min). Check the Actions tab if the site doesn't update.
- **Edit copy in the browser:** https://mattleete.github.io/admin/ (Decap CMS; Save = draft PR, Publish = live). Login via `tools/decap-oauth` on Vercel.

## Conventions

- No spaces or typos in file/folder names (kebab-case).
- Case studies are Markdown in `src/case-studies/`; the shared template is `case-study.njk` + `assets/case-study.css` (one copy).
  Migrated bodies keep their bespoke HTML blocks; new ones use plain `## Heading` sections (see `csSections` in `.eleventy.js`).
- Case-study access: Occypicks is **public** (own product); the super fund / AI accelerator case studies are **password-gated** (`MattLeete`, set in `src/_data/site.yml`).
  The gate is an in-page panel under the hero (nav + title stay visible) with an "Email for access" button. A recruiter can be sent a
  one-click unlock link: `portfolio-case-study-<slug>.html#access=MattLeete` — it unlocks and removes itself from the URL.

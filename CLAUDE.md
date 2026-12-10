# Minuet of Forest

Public portfolio and docs site for Luca (WandeR). Static site, hosted free on GitHub Pages as a project site at `https://wander22lstr.github.io/minuet-of-forest/`. `site` and `base` live in one place, `site.config.mjs` (`BASE = "/minuet-of-forest"`), so a future custom domain only needs those values changed. Every internal link and asset must respect `base` (use `url()` from `src/lib/site.ts`). **This repo is public: every file in it, including this one, is visible to anyone.**

This project uses Lens of Truth; see `.lens/CLAUDE.md`.

## Hard rules
- Never put private information in this repo: no IP addresses, tailnet or host names, MAC addresses, SSH aliases, usernames of machines, schedules, tokens, webhooks, Discord IDs, home address, phone number. `npm run scan` checks for these.
- Never invent content. Resume bullets, dates, research claims, publications, grades, affiliations and links come from Luca. Use `TODO(Luca)` placeholders and mark unfinished pages `draft: true`; drafts are excluded from the production build and navigation. An unfinished page that should still be linked gets `status: wip` instead (the In progress card, body hidden; see `.lens/CLAUDE.md`).
- Luca writes all prose on the site. You build structure, outlines and layout only; any text a visitor reads goes in as a `[placeholder]` (in `src/data/copy.yaml` where possible). One exception (Luca, 2026-12-06): project docs under `/docs/` may be development text written with Claude Code from each project's own repo. Those pages carry `devText: true`, which shows a small note saying so. Read the source repo, never invent, and leave out everything on the never-publish list.
- No paid services, no analytics or trackers, no third-party scripts, no CDN fonts. Everything is self-hosted and works offline once built. One exception (Luca, 2026-12-10): class project videos on Japanese pages are click-to-play YouTube blocks (`<div class="yt" data-yt="ID" data-title="…">` with a plain link inside; script in `src/pages/japanese/[page].astro`). Nothing loads from YouTube until the visitor presses play. Don't use it elsewhere without asking.
- Do not touch GitHub settings or any account. Luca does that; the steps are in `DEPLOY.md`.
- Nothing from the private sibling site (Nocturne of Shadow) belongs here: no content and no screenshots. The one exception is its single docs page (`src/content/docs/docs/more/nocturne-of-shadow.md`), which says in general terms what it is (Luca, 2026-12-06), with no link. The one link is the hidden footer medallion, which points to its login page only, using one config value (`NOCTURNE_URL`).

## Stack
Astro (static output) with Starlight for the `/docs/` and `/research/` sections. LaTeX maths via remark-math and KaTeX (self-hosted). Builds on the Mac or in GitHub Actions, never on the Pi. The resume PDF is generated at build time (headless Chromium via Playwright) from the same YAML as the web pages.

## Look
Light, easy on the eyes: warm off-white, sage tints, dark forest green as the main color. Tokens in `docs/design-spec.md` and `src/styles/tokens.css`. Function and accessibility first; decorative Ocarina of Time theming and logos come in a later handoff.

## Layout
- `CLAUDE.md` (this file), `DEPLOY.md` (Luca's deploy steps)
- `docs/`: roadmap to 1.0 (`roadmap.md`), site plan (`site-plan.md`: the five sections Docs, CV, Garden, Japanese, About), handoff 01, design spec, logo spec, sibling projects, Temple of Time summary and outline, Lens of Truth handoff (`lens-of-truth-handoff.md`)
- `site.config.mjs`: SITE, BASE, NOCTURNE_URL
- `src/data/copy.yaml`: site copy (except the Lens pages', which is in their layouts), as `[placeholders]` until Luca writes it
- `src/data/sections.yaml`: whole sections marked `draft: true` (currently the Garden): not built, and gone from the top bar and homepage in production
- `src/data/*.yaml`: resume (Physics) and resume-jp (Japanese), projects, contact
- `src/data/layouts/`: Lens of Truth layouts, text included: home, About, CV, Garden and Japanese
- `.lens/`: Lens of Truth adapter (config, block types, renderer, its own `CLAUDE.md`)
- `src/content/pages/*.md`: Garden pages written in Markdown (currently), at `/garden/<name>/`
- `src/content/japanese/*.md`: Japanese section pages (coursework, language progress, projects, writing samples), at `/japanese/<name>/`, listed on the `/japanese/` landing page
- `src/content/docs/research/`: research (GRB fellowship page, capstone overview and milestone pages). `src/content/capstone-log/`: capstone progress log, one file per entry
- `src/content/docs/docs/<project>/`: project docs (overview, pages, changelog). New projects also go in `PROJECTS` in `astro.config.mjs`. Smaller projects get one page each in `src/content/docs/docs/more/` (the "More projects" group)
- `scripts/`: PDF build, dist checks, accessibility, privacy scan, todo listing; `scripts/logos/`: shared logo engine (`engine.mjs`), medallion plate (`plate.mjs`) and one file per project
- `logos/`: generated logo sets for Luca's other projects (not part of the site build)

## Commands
| Command | What |
|---|---|
| `npm run dev` | Dev server (drafts visible, with a banner) |
| `npm run build` | Static build + `resume.pdf` |
| `npm run preview` | Serve the build under the base path |
| `npm run check` | Built output: no TODO text, no drafts, no external loads, no broken or base-less links |
| `npm run a11y` | axe, 360px overflow, keyboard walkthrough, medallion |
| `npm run scan` | Repo and build scan for never-publish identifiers |
| `npm run todos` | Every remaining `TODO(Luca)`, `[placeholder]` and draft page |
| `node scripts/make-logos.mjs [forest\|light\|shadow\|ice]` | Regenerate project logos: this site's (`src/assets/logo/`, icons in `public/`) and other projects' (`logos/<project>/`). Spec: `docs/logo.md` |

Set `CHROMIUM_PATH` to use an installed Chromium instead of `npx playwright install chromium`.

## Versioning
The site version lives in `package.json` and shows in the footer next to the medallion. Bump it for each release and add an entry to `CHANGELOG.md`. The middle number only goes up to 9: after `x.9.0`, releases step the last number (`0.9.1`, `0.9.2`, …), never `0.10.0`.

## Workflow
Read the handoff you were given, meet its acceptance test, and list anything you could not verify. Commit in small steps.

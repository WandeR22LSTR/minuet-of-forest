# Bringing dev docs in from the GitHub repos

Most of Luca's repositories are private, and this one is public. Nothing is copied from a private repo until Luca has decided what is public for that project. Each project's docs are written for this site, not mirrored.

## Where things go
| What | Where |
|---|---|
| A project's docs | `src/content/docs/docs/<project>/`: `overview.md` (order 1), one page per topic, `changelog.md` (order 99) |
| A new project | its folder as above, plus a line in `PROJECTS` in `astro.config.mjs` and an entry in `src/data/projects.yaml` |
| Research code (GRB fellowship) | `src/content/docs/research/code.md` |
| Capstone milestones | a page next to `src/content/docs/research/capstone/index.md`; dated notes in `src/content/capstone-log/` |

Every new page starts with `draft: true` and `TODO(Luca)` placeholders, so it stays out of the build until Luca publishes it. A project's sidebar group only appears once one of its pages is published.

## Per project, before importing
- [ ] Luca has decided what the public summary says (Temple of Time: `docs/temple-of-time-summary.md`).
- [ ] The repo's README, docs folder and changelog are read for structure only: topic pages, versions, dates.
- [ ] Nothing private comes across: host names, addresses, tokens, schedules, screenshots of private tools (see `CLAUDE.md`). Run `npm run scan`.
- [ ] Code is linked only if its repository is public; otherwise describe it in words.
- [ ] Changelog versions come from the repo's tags or changelog, never invented.

## Repos without a docs folder here yet
Luca decides whether each one gets public docs, and names it here only once it does (Lens of Truth is already public). Nocturne of Shadow never does (`CLAUDE.md`).

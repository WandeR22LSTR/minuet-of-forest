# Changelog

The version is in `package.json` and shows in the site footer next to the medallion.
Bump it with every release and add an entry here.

## 0.9.13 (2026-12-29)
- Resumes: GPA updated to 3.44 after Fall 2026 grades (Physics and Japanese).

## 0.9.12 (2026-12-23)
- **Project docs: who wrote what.** The pages no longer speak as Luca. Reasons were checked against each project's own repo and cut where nothing records them; decisions on record as Luca's are credited to Luca.
- The shared note (`devtext.note` in `copy.yaml`) is reworded, and Privacy and principles describes the split.
- Corrections: Syncthing isn't a container, Nocturne of Shadow's password gate isn't in use, the click-to-play videos are listed as an exception, and a line saying nothing on the home server is reachable from the internet is gone.
- Changelog pages brought up to date for Temple of Time (2.1.11), Ice Cavern (0.2.8) and this site.

## 0.9.11 (2026-12-10)
- Japanese landing page: the class pages fold into one **Choose a class** menu (highest course number first); Language progress and Projects stay listed below it. The empty In progress card is gone.
- Coursework page removed (the class menu replaces it). Writing samples is a draft for now.
- JPN 201, 202, 302 and 401 are live (no In progress card); 450 and 460 stay in progress. Placeholder lines are gone from the class pages, and so is 302's empty 私と日本語 heading.

## 0.9.10 (2026-12-10)
- **Japanese: class pages.** `/japanese/jpn-401/` is the JPN 401 personal webpage (project titles and videos; in progress, body hidden until the video links are in). `/japanese/jpn-302/` brings over the JPN 302 summary webpage from Google Sites: the self-introduction, both projects and the learning resources, in the original wording. JPN 401 shows its three project videos (吉備津の釜, Project 2, the final project). JPN 201 (Fall 2024), 202 (Spring 2025), 460 and 450 get pages with their project videos too. Coursework's In progress card links to all of them.
- **Click-to-play videos** on Japanese pages: a `.yt` block shows a play button on the site's own background and loads nothing from YouTube until it's pressed (then a `youtube-nocookie.com` embed). Without JavaScript it's a plain link. Luca's choice, 2026-12-10: the one exception to "nothing from other sites".
- a11y: also checks `/japanese/jpn-302/` and `/japanese/jpn-401/`.

## 0.9.9 (2026-12-06)
- **Project docs**, written with Claude Code from each project's repo with identifiers left out: Temple of Time (eleven pages and a changelog), Prelude of Light (overview, Discord bot, dashboard, how it's built), Ice Cavern (five pages and a changelog) and Minuet of Forest (six pages and a changelog).
- Docs: a "More projects" group with one page each for Saria's Song, Bottom of the Well, Bunny Hood, Lens of Truth, Song of Time and Nocturne of Shadow. Saria's Song's own section is gone.
- Docs pages written with Claude Code during development (`devText: true`) show a small note saying so.

## 0.9.8 (2026-12-06)
- About: the placeholder line above the statement of purpose is gone.

## 0.9.7 (2026-12-06)
- About: the statement of purpose is written.

## 0.9.6 (2026-12-05)
- Homepage: no logo beside the name (the header already has it); the name and line beneath it are centred.
- Homepage: the Research button is gone; research is reached from Docs.
- Homepage Japanese card: its line is written.
- Lens text blocks: a centred block narrower than its columns now sits in the middle.

## 0.9.5 (2026-12-04)
- **Whole sections can be drafts.** `src/data/sections.yaml` (in Lens under **Data files**, as "Sections (drafts)") marks a section `draft: true`. A draft section is left out of the public site entirely: its pages aren't built, and it leaves the top bar and the homepage band. It still shows in `npm run dev`, and in Lens with the Drafts switch on.
- **The Garden is a draft** for now: `/garden/` and `/garden/currently/` are gone from the public site, and so is the `/currently/` forward.
- Homepage band: Docs, CV, Japanese and About in two rows of two; the Garden card sits last, full width, for when it returns.
- Checks: `npm run check` fails if a draft section is built or linked; `npm run a11y` skips draft sections.

## 0.9.4 (2026-12-04)
- **In-progress pages instead of missing ones.** Unfinished areas are now live and linked, each showing a calm "In progress" card (`src/components/WorkInProgress.astro`) in place of a 404 or nothing:
  - `/research/` (with Code and notebooks, and Capstone), the four Japanese pages, and each project's docs Overview (Temple of Time, Prelude of Light, Saria's Song, Ice Cavern, Minuet of Forest).
  - The Garden, CV and Japanese landing pages carry the same card as a Lens block.
- **Driven by data, switched off in Lens.** Markdown pages: `status: wip` in the frontmatter, with an optional `wip:` (`blurb`, `links`, `eta`, `content: hide | show`); `status: live` removes the card. Lens pages: the new **In progress** block, whose Status switch does the same. Bodies stay hidden (`content: hide`) until they're ready, and so do their tables of contents.
- Blurbs written for Research, the four Japanese pages, the project overviews, Garden and CV. Research code, Capstone and the Japanese landing page keep `TODO(Luca)`, which never shows, so those cards show only their label. The label is `wip.label` in `copy.yaml`.
- Japanese page list: in-progress pages are tagged, and a description that's still a bare `[placeholder]` isn't listed.
- `npm run todos` lists every in-progress page and block.

## 0.9.3 (2026-11-30)
- Both resumes: the Project Portfolio line is written.

## 0.9.2 (2026-11-30)
- **Both resumes filled in** from the applications side's final versions: Physics leads with Research, Japanese with Education and Japanese Ability. The portfolio line stays out (`TODO(Luca)`) until it's written.
- **Resume page:** a `PHY | JP` switch at the top right (each version keeps its own address, so links and Back work), the resume in the site's colours with a Trebuchet MS typeface, and one **Download PDF** button at the bottom that follows the version shown (`Simeoni_Resume_Physics.pdf`, `Simeoni_Resume_Japanese.pdf`).
- **New resume data shape:** ordered sections, each with entries (`org`, `location` or `url`, `role`, `dates`, `gpa`, `note`, `bullets`, `groups` of sub-lists) and/or plain bullets. Explained at the top of `resume.yaml`; still edited in Lens under **Data files**.
- **PDFs** are still built from the data, now as the plain one-page resume (Arial, black text, grey rules, US Letter) rather than a print of the styled page. No phone number on the page or in the PDFs.
- Checks: each PDF must be exactly one page; the privacy scan also catches US-style phone numbers.

## 0.9.1 (2026-11-13)
- **Japanese** joins the top bar as a fifth section (`/japanese/`), for coursework, language progress, projects and writing samples.
  - The landing page is a Lens page: an introduction, an automatic list of the section's published pages (new `page-list` block), and a button to the Japanese resume.
  - Each area is a Markdown page at `/japanese/<name>/` (`src/content/japanese/`), edited and added in Lens. Four start as drafts: Coursework, Language progress, Projects, Writing samples.
  - The homepage band previews five sections (three, then two).
- **Two resumes:** Physics (`/resume/`, `resume.pdf`) and Japanese (`/resume/jp/`, `resume-jp.pdf`), each from its own data file and both editable in Lens. A switch at the top of each moves between them, and each version's name comes from its file (`version`). Checks cover both pages and both PDFs; Japanese text prints as selectable text in the PDF.
- Contact email set, in Contact and both resumes.
- Roadmap: the applications sprint updated for what's decided (email, research credit as on the fellowship poster), with the two resumes, the Japanese section and target dates (resumes by Dec 1; research and Japanese by early January). Application details stay outside this public repo.

## 0.9.0 (2026-10-31)
Four sections, one top bar: **Docs · CV · Garden · About** (see `docs/site-plan.md`).
- **Docs** absorbs Projects: the Docs landing page lists every project and links to research once it's published. The site's top bar now also shows on docs and research pages (in Starlight's menu on phones).
- **CV** (`/cv/`): a research highlight, selected projects, Resume and PDF buttons, and contact details.
- **Garden** (`/garden/`): Currently moves in, at `/garden/currently/`.
- **About** (`/about/`): about the portfolio, the statement of purpose, and contact details.
- The homepage keeps Luca's intro and gains a Research button (shown once research is published) and a band previewing each section.
- About, CV and Garden are Lens of Truth pages, editable like the homepage. New Lens blocks: `contacts`; cards gain a `plain` style; buttons gain alignment and wait for draft pages to be published.
- Docs, research and Garden's Markdown pages are listed for Lens of Truth (`content` in `.lens/lens.config.json`), so Lens 0.4.0 edits them as text beside the live page and creates new ones as drafts.
- Old addresses forward: `/projects/` to `/docs/`, `/contact/` to `/about/`, `/currently/` to `/garden/currently/` (to `/garden/` while Currently is a draft).

## 0.8.1 (2026-10-29)
- Lens of Truth shows the site as published: with `LENS_DRAFTS=0` (which Lens 0.3.0 sets), the dev server hides draft pages from links, navigation and the homepage, as the build does. Lens's Drafts switch shows them again. Plain `npm run dev` is unchanged and still shows drafts.

## 0.8.0 (2026-10-22)
- The homepage can be edited in Lens of Truth, Luca's layout editor: it is rendered from
  `src/data/layouts/home.layout.json` through `.lens/` (see `.lens/CLAUDE.md` and
  `docs/lens-of-truth-handoff.md`). It looks as before, and its wording is unchanged.
  The logo, the Research card's link and the Currently snippet stay dynamic.
- The homepage's text moved from `copy.yaml` into its layout file; `npm run todos` lists
  placeholders in layout files too.
- Fix: the homepage's Currently snippet showed the page's second section instead of its first.

## 0.7.0 (2026-10-20)
- Phase 1 structure (see `docs/site-plan.md`): CV and About pages removed; Now page replaced by Currently (media);
  research and capstone moved into the docs layout with LaTeX maths (KaTeX, self-hosted); capstone progress log
  (`src/content/capstone-log/`); a docs section per project (overview, changelog). Project sidebar groups appear
  once they have a published page.
- Shared logo engine for all project logos (`scripts/logos/`, `node scripts/make-logos.mjs`).
- Prelude of Light logo redrawn with it: consistent top-left lighting, standard margins, soft shadow,
  rounded raster icons, Discord avatar (`logos/prelude-of-light/`).
- Site adds favicon.ico, 192/512 icons and a web manifest.
- Nocturne of Shadow logo: shadow medallion mark and full medallion (`logos/nocturne-of-shadow/`).
  The hidden footer link to Nocturne now uses the mark instead of a placeholder circle.
- Prelude of Light full medallion (light and dark), plus large renders.
- Ice Cavern logo: the water medallion in an ice palette, with a frozen full medallion (`logos/ice-cavern/`).
- Handoff zips for the Prelude and Nocturne sessions in `logos/handoffs/`.
- Fix: with `NOCTURNE_URL` set, the footer no longer overflows at 360px.

## 0.6.1 (2026-10-18)
- Site live on GitHub Pages.
- Hylia Serif as the display font for headings and titles.
- Forest medallion logo, generated by `scripts/make-logos.mjs` (spec: `docs/logo.md`), in a mostly low-poly style:
  the mark (blades on a tile) in the header, docs, browser tab, bookmarks and link previews;
  the medallion in the footer next to the site version.
- All site copy moved to `src/data/copy.yaml` as placeholders, for Luca to write.

## 0.5.0 (2026-10-18)
- Handoff 01: Astro + Starlight site, resume and CV with generated PDFs, project and docs structure,
  accessibility, draft handling, checks, deploy workflow, hidden Nocturne link.

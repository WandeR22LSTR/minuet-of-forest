# Roadmap to 1.0

From 0.9 (five sections built, every page editable in Lens of Truth) to a finished site people can find their way around. The structure is done (`docs/site-plan.md`); what's left is mostly Luca's writing, a few decisions only Luca can make, and a visual pass.

**Where things stand (2026-12-10):** the homepage, About, the contact email and both resumes are written, and every project has its docs (development text written with Claude Code). Research, Capstone, the CV page and the Japanese section are live with an **In progress** card until they're written. The Garden is off the public site for now (a draft section). The internship, REU and study abroad applications still come first, so the roadmap starts with the sprint on research, the CV and the Japanese section.

## How to work through it
1. **Pick the next unticked item** below, in milestone order.
2. **Write it in Lens** (**☰ Menu** shows every page and data file with what's left to write):
   - Layout pages (Home, About, CV, Garden) and Markdown pages (docs, research, Currently) are in the page picker.
   - Fill in the `[placeholders]` and replace the `TODO(Luca)` lines.
   - Check it with **▶ Preview** at 360 and 1280.
3. **Publish it** once it's finished. A page showing the **In progress** card goes live when its `status` is switched from `wip` to `live` (Markdown pages in their editor, Lens pages with the **In progress** block's Status switch). A draft (`draft: true`) stays off the live site until **Draft** is unticked.
4. **Commit & Push** (Cmd/Ctrl+K) after each sitting. Pushing `main` publishes the site.
5. **See what's left** with `npm run todos`. A section is done when its checklist is ticked and `todos` lists nothing for it.
6. **Structure changes** (a new page, a new block type, a layout that Lens can't make) are for Nabooru: start a chat on this repo with what you want.

Text that isn't on a page lives in YAML data files: site text (`copy.yaml`: page descriptions, 404), contact, projects, the resumes, and which whole sections are drafts (`sections.yaml`). They're in Lens too: **☰ Menu → Data files** opens each as a form beside the page that shows it. This roadmap is in **☰ Menu** as well: tick items there and Lens updates this file.

## Applications sprint: resume, research, CV, Japanese
For the internship, REU and study abroad applications. These come before everything else, in this order: each assignment is one sitting. Reviewers arrive from the link on the resume, so the resume, the research page, the CV page and the Japanese section are what they see.

This list is only what shows on the site. Deadlines, requirements, statements, letters and which resume to send where are tracked outside this repo (it's public). Versions tailored to a single application are made there too; the site holds the two general ones.

### Assignment 1: The facts the site needs
- [x] Email to show: decided, and entered in Contact and both resumes (change it in **Data files** if that ever changes).
- [x] Research credit: the group name and credits as presented at the A&S summer fellowship poster.
- [x] Read the Contact page and both resumes once on the live site, since the email is public.

### Assignment 2: Resume (by Dec 1)
Two versions, switched with the button at the top of each: **Physics** (`/resume/`) and **Japanese** (`/resume/jp/`), each with its own PDF. What each version says and leads with is decided on the applications side; this list is only getting it onto the site.
- [x] **Resume (Physics)** (**Data files**): headline, education, research experience (credits as on the poster), skills, projects.
- [x] **Resume (Japanese)** (**Data files**): its entries, as decided on the applications side.
- [x] Open both with **▶ Preview**, and check both PDFs as printed after a build.

### Assignment 3: Research page (by early January; **Docs and research → Research**)
- [ ] Overview paragraph, starting from the poster's wording.
- [ ] The fellowship: programme, group and credits as on the poster, dates.
- [ ] The question, the data, and the method (maths in `$...$`, code blocks).
- [ ] Results: figures with captions (**Add image…**).
- [ ] Notebooks and code links; what's next; publications only if any exist, else delete the section.
- [ ] Switch it from **In progress** to live (`status: live`).

### Assignment 4: CV page and what frames it
- [ ] CV: research highlight.
- [ ] CV: selected projects. For each card: title, one line, **Link** to its docs. Remove a card you can't fill yet.
- [ ] CV: label for the PDF button.
- [ ] CV: switch its **In progress** block to live once the page is written.
- [ ] Site description, and the descriptions of the CV, resume, Japanese resume and Japanese pages (**Data files → Site text**): the lines link previews show.
- [x] About: the statement of purpose *of the site* (not your application statement).

### Assignment 5: Capstone (**Docs and research → Capstone**)
- [ ] Overview and its three layers. Switch it from **In progress** to live.
- [ ] Capstone progress log: the first entry, in `src/content/capstone-log/` (Nabooru can make these editable in Lens).

### Assignment 6: Japanese section (by early January; `/japanese/`, in the top bar)
All of it shows here: coursework, language progress, projects and writing samples. Each is its own page under `/japanese/`, so the section can be rearranged as its requirements arrive.
- [ ] **JPN 401 personal webpage (due Dec 14):** in **Japanese (Markdown) → JPN 401 (Fall 2026)**, the project titles and a line each (Project 2 and the final project are linked; add Project 1 if you want it). Then `status: live`. Submit the page's link on Brightspace.
- [ ] **JPN 201, 202, 450, 460:** check the terms and headings, add a line each, then `status: live`.
- [ ] **JPN 302:** fix or keep the two typos (noted at the top of the file), the 私と日本語 piece, then `status: live`.
- [ ] The landing page: introduction, and the heading over the list of pages (**Pages → japanese**). The list fills itself with every published page. Then switch its **In progress** block to live.
- [ ] **Japanese (Markdown) → Coursework**, **Language progress**, **Projects**, **Writing samples**: they're listed now with an **In progress** card. Write each and switch it to live (`status: live`). Rename, delete or add pages (**+ New page here**) as needed.
- [ ] The **Resume (Japanese)** button on the landing page leads to the Japanese resume.

**Pacing:** both resumes polished by **Dec 1**, the first day a reviewer may open the site; the research page and the Japanese section by **early January**; the CV page and the rest alongside.

**Done when:** `/resume/`, `/resume/jp/`, `/research/`, `/cv/` and `/japanese/` show no placeholders or `TODO`, both PDFs read well printed, and the links are on your applications.

## Milestone 1: The rest of what's on show
Every other published page reads as finished. Drafts can stay drafts.

### Site-wide
- [ ] 404 page: title, message, link back home (**Data files → Site text**).
- [ ] Page description for About (**Data files → Site text**).

### Home
- [x] Title and intro.
- [x] Previews of Docs, CV, Japanese and About.

### Docs landing page
- [ ] Description, introduction, guide to the research section, link text to research, guide to the projects.

**Done when:** `npm run todos` lists no placeholders for these pages, and **▶ Preview** shows none anywhere you can reach from the top bar.

## Milestone 2: Project docs
The docs pages are written and published: development text written with Claude Code from each project's repo (`devText: true` shows a note saying so). The Temple of Time public summary was approved on 2026-12-06. What's left is the Docs landing page's list.

### For each project
- [ ] Its entry in `projects.yaml`: summary, link label. It shows on the Docs landing page.

| Project | Pages now |
|---|---|
| Temple of Time | overview, changelog, 10 chapters |
| Minuet of Forest | overview, changelog, 5 pages |
| Prelude of Light | overview, 3 pages |
| Ice Cavern | overview, changelog, 4 pages |
| More projects | one page each: Saria's Song, Bottom of the Well, Bunny Hood, Lens of Truth, Song of Time, Nocturne of Shadow |

**Done when:** the published projects have no `TODO(Luca)` and the Docs landing page lists them with working links.

## Milestone 3: Garden
The Garden is a draft section for now: it's off the public site, and shows in `npm run dev` and in Lens with **Drafts** on. It comes back when `draft: false` is set for `garden` in **Data files → Sections (drafts)** (`src/data/sections.yaml`).
- [ ] Introduction to the garden, and its page description (**Data files → Site text**).
- [ ] Link text to the Currently page (shows once Currently is published).
- [ ] **Currently:** Reading, Watching, Playing, Listening, and its description. Publish it; the Garden page shows its first section.
- [ ] **Project screenshots and demos:** decide where they live (Garden pages, or each project's docs) and add the first ones. Images go in through **Add image…** in Lens.
- [ ] **Obsidian notes** (the published slice of the vault): needs building first.
  - Lens: read-only access to the vault (a Lens version bump).
  - Minuet: a notes section in the Garden.
  - Decide which notes are public before anything is built.

**Done when:** Currently is published, the Garden page has something beyond its introduction, and the Garden is back on the public site.

## Milestone 4: Visual pass
Theming, animation and possibly sound. Philosophically minimal, to keep a semi-professional feel:
- every effect earns its place;
- respects `prefers-reduced-motion`;
- any sound is off by default and opt-in;
- nothing gets in the way of reading.

- [ ] Decide the direction (Ocarina of Time theming, how much).
- [ ] A handoff for it, then build. Checks stay green: contrast, 360px, keyboard.

## 1.0 release checklist
- [ ] The applications sprint and Milestones 1–3 done (or the parts left over deliberately parked, written down here).
- [ ] `npm run todos`: empty, or every remaining item deliberately parked.
- [ ] `npm run build`, `npm run check`, `npm run a11y` and `npm run scan` all pass.
- [ ] Read every page once on a phone and once on a computer, following only the top bar and the links.
- [ ] Resume PDF checked as printed.
- [ ] `NOCTURNE_URL` set if Nocturne is live (the hidden footer medallion), or left empty.
- [ ] Version 1.0.0 in `package.json`, with a `CHANGELOG.md` entry.

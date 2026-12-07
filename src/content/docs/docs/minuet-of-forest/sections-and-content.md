---
title: "Sections and content"
description: "Minuet of Forest: the sections, where their content lives, drafts and in-progress pages."
devText: true
sidebar:
  order: 2
---

## Sections

| Section | Address | Built from |
|---|---|---|
| Home | `/` | A Lens layout: the intro and a card for each section |
| Docs | `/docs/` | Starlight: a docs section per project, the smaller projects, and research |
| CV | `/cv/` | A Lens layout, with the resume pages at `/resume/` and `/resume/jp/` |
| Japanese | `/japanese/` | A Lens landing page listing the section's Markdown pages |
| About | `/about/` | A Lens layout, with contact details from a data file |
| Garden | `/garden/` | Markdown notes; the whole section is a draft for now |

## Where content lives

- **Layouts** (`src/data/layouts/`): one JSON file per Lens page, text included.
- **Markdown** (`src/content/`): docs, research, Japanese pages and Garden notes.
- **Data files** (`src/data/*.yaml`): site text, contact details, projects, and the two resumes.
- **One config file** holds the site's address and base path, so moving to a custom domain changes two values.

## Drafts, sections and "In progress"

- **A draft page** (`draft: true`) is left out of the production build and navigation entirely, but shows in development and in Lens with its Drafts switch on.
- **A draft section** (in `sections.yaml`) takes a whole section off the public site: its pages, its top-bar tab and its homepage card. The Garden is one for now.
- **An in-progress page** (`status: wip`) is built and linked but shows a calm "In progress" card, with an optional line on what's coming and links to anything already real. Its body stays hidden until it's ready. Lens pages have the same card as a block, with a switch to turn it off.
- **Placeholders never leak.** Text still marked as a to-do is never rendered, and the build check fails if any reaches the output.

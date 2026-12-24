---
title: "Editing with Lens of Truth"
description: "Minuet of Forest: how the site is set up for visual editing in Lens of Truth."
devText: true
sidebar:
  order: 3
---

[Lens of Truth](../../more/lens-of-truth/) is Luca's desktop app for editing sites visually. This site carries a small `.lens/` folder that tells Lens what it can edit and how.

## What Lens can edit here

- **Layout pages** (Home, CV, Japanese, About, Garden): sections, groups and blocks on a twelve-column grid, with per-screen-size layouts. Blocks include headings, text, images, buttons, cards, contact details, page lists and the "In progress" card.
- **Markdown pages**: docs, research, Japanese pages and Garden notes, edited beside their live preview, with new pages starting as drafts.
- **Data files**: site text, contact details, projects, both resumes and the draft sections, as forms.
- **The roadmap**: the road to 1.0, ticked off from Lens's project menu.

## How it fits together

- **Block types** are listed in one file, with the fields Lens shows for each. A renderer in the site draws each block, so the page Lens shows is the real page.
- **Design tokens by name.** Spacing and colours are picked from the site's tokens, not typed as values.
- **Drafts in Lens.** Lens starts the site's dev server showing the site as published; its Drafts switch restarts it with drafts, draft sections and hidden cards visible, each marked.
- **Commit and push** from Lens publishes: pushing the main branch runs the checks and deploys.

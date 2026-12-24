---
title: "Lens of Truth"
description: "A desktop app for visually editing the layouts and pages of Luca's sites."
devText: true
sidebar:
  order: 3
---

Lens of Truth is a private desktop app, for macOS and Windows, that edits Luca's sites visually. Turn the lens on and the page shows its structure; select a block, resize it on the grid or change its text, and the change is written back to the site's own files. This site is edited with it.

## What it does

- **Edits the real page.** It starts the site's own development server and shows the live page, so what gets edited is what visitors see.
- **Layouts and blocks.** Hover to see a block's name, click to select it, drag its handles to snap it to the grid's columns, per screen size. The fields in the side panel come from the site's own list of block types and design tokens.
- **Markdown pages and data files.** Docs and research pages are edited beside their preview. YAML files (site text, contact details, resume) become forms, and their comments, quoting and spacing survive untouched.
- **Drafts.** A switch shows the site as published, or with its draft pages and sections too.
- **Roadmap and what's left.** A project menu shows the site's roadmap with progress bars, and every page or file that still has text to write.
- **Images.** Drop an image on the page to add or replace one, and set the part that must stay in view when it's cropped.
- **Commit, push and pull** from the app. It never does either on its own, never force-pushes, and leaves no merge conflicts in the files.

## How it's built

- An Electron app, installed with a double-click on either system, that reads a small `.lens/` folder in each site describing its blocks, pages and data files.
- Undo for every edit, and plain explanations when something is missing or a server fails to start.
- Nothing from Lens ends up in a site. The app adds its editing layer to the preview only, and a test builds an edited site to check.
- The lens marks only what's in play. Until 0.3.0 it outlined every section, block and grid at once; now a block is outlined when it's pointed at or selected, so the page stays readable.

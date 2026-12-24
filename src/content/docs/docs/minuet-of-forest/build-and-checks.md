---
title: "Build and checks"
description: "Minuet of Forest: the stack, the resume PDFs, CI and deploys."
devText: true
sidebar:
  order: 5
---

## Stack

- **Astro**, static output, with **Starlight** for the docs and research sections.
- **Maths** with remark-math and KaTeX, rendered at build time and self-hosted.
- **Hylia Serif** for headings, self-hosted.

## Resume PDFs

Each resume is a web page and a one-page PDF, both generated from the same YAML file. At build time a headless Chromium prints the plain PDF version (US Letter), and a check fails the build if either PDF runs past one page.

## Checks

Every build runs four checks:

| Check | What it catches |
|---|---|
| Build | Content that doesn't match its schema, broken pages |
| Dist check | To-do text or draft pages in the output, external loads, broken links, links missing the base path |
| Privacy scan | Never-publish identifiers in the repository or the build |
| Accessibility | axe errors on every main page, horizontal overflow at 360 px, the keyboard tab order, and the hidden medallion |

## CI and deploys

GitHub Actions runs the build and all four checks on every pull request without deploying, so a change is tested before it merges. Merging to the main branch runs them again and deploys to GitHub Pages. Nothing is built on Luca's home server, which doesn't have the memory to spare.

## Versioning

The version shows in the footer beside the medallion and gets a changelog entry with every release. The middle number stops at 9, after which releases step the last number.

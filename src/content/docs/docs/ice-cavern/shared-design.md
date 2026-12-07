---
title: "Shared design"
description: "Ice Cavern: the design tokens, colour themes, project registry and logos the project family shares."
devText: true
sidebar:
  order: 4
---

## Design tokens and themes

The hub holds the design tokens every project in the family uses: shared scales for spacing, type and radii, plus one colour set per theme.

| Theme | Used by |
|---|---|
| Ice Cavern | The hub itself: light-first ice blues, with red ice and Blue Fire accents |
| Forest | Seeded from this site's colours, light only |
| Shadow | Nocturne of Shadow |
| Bunny Hood | The Bunny Hood extension: golden tan and plum |

Most have light and dark versions, and a contrast check tests every theme's text colours against WCAG. A small script copies the tokens into a sibling project, so each project keeps a plain copy and never depends on the hub at build time.

## The project registry

One file lists every project: its status, visibility, theme, links and logo. The doors, the project pages and the cavern menu are built from it. Links to things on the home server are stored as paths or ports only, and the browser fills in the host, so no address is ever in the repository.

## Logos

The water medallion is the hub's own logo. The door logos (the Triforce for Temple of Time, the Kokiri spiral for Saria's Song, the Sheikah eye for Lens of Truth, and the rest) come from the same logo engine as this site. A door whose logo is missing shows its initials instead.

## Type

Hylia Serif for headings and a book serif for text, both self-hosted.

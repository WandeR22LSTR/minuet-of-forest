---
title: "Bottom of the Well"
description: "My Obsidian vault, and the read-only copy that lets Claude read my notes."
devText: true
sidebar:
  order: 1
---

Bottom of the Well is my Obsidian vault: class notes and references, an active notebook, media lists, project notes and the templates that hold them together.

## What it does

- **Notes first.** Obsidian is where I write and keep everything. Obsidian Sync keeps the vault on my devices.
- **A read-only mirror.** A text-only copy of the vault (Markdown, canvases and bases, never settings or trash) is kept in a private GitHub repository. The home server ([Temple of Time](../../temple-of-time/overview/)) receives a one-way copy and commits any change within a couple of minutes.
- **Readable from anywhere.** Because the mirror is a GitHub repository, a Claude session in the cloud can look things up in my notes without any of my computers being on. A small Claude skill, Song of Storms, does those lookups, and never writes.

## How it's built

- One-way sync from my desktop to the home server, so nothing on the server can change the real vault.
- A small script and a timer on the server that stage, commit and push the copy, keeping the git history outside the synced folder.
- A status card on the server's dashboard ([Prelude of Light](../../prelude-of-light/overview/)) shows when the mirror last ran.

---
title: "Bottom of the Well"
description: "Luca's Obsidian vault, and the read-only copy that lets Claude read the notes."
devText: true
sidebar:
  order: 1
---

Bottom of the Well is Luca's Obsidian vault: class notes and references, an active notebook, media lists, project notes and the templates that hold them together.

## What it does

- **Notes first.** Luca writes and keeps notes in Obsidian, and Obsidian Sync keeps the vault on each device.
- **A read-only mirror.** A text-only copy of the vault (Markdown, canvases and bases, never settings or trash) is kept in a private GitHub repository. The home server ([Temple of Time](../../temple-of-time/overview/)) receives a one-way copy and commits any change within a couple of minutes.
- **Readable from anywhere.** Because the mirror is a GitHub repository, a Claude session in the cloud can look things up in the notes without any of Luca's computers being on. A small Claude skill, Song of Storms, does those lookups, and never writes.

## How it's built

- One-way sync from Luca's PC to the home server, so nothing on the server can change the real vault.
- A small script and a timer on the server that stage, commit and push the copy, keeping the git history outside the synced folder.
- A status card on the server's dashboard ([Prelude of Light](../../prelude-of-light/overview/)) shows when the mirror last ran.

## Why it works this way

The mirror first ran once an hour, which meant a session couldn't see edits from the last hour. Since [1.3.0](../../temple-of-time/changelog/#130--134-2026-11-16) it checks every two minutes. The alternatives were written down at the time:

- **Reacting to each file change** needs a process running all the time, to save about 0.2% of one of the Pi's cores.
- **Pushing straight from the PC** would put a git repository and a GitHub key next to the real vault, and an Obsidian plugin that does it could also write into the vault.
- **Refreshing only when a session asks** would mean opening the server to the internet, or checking GitHub constantly.

---
title: "8. Custom software"
description: "Temple of Time: the code Claude Code wrote for the server, and how it's tested and deployed."
devText: true
sidebar:
  order: 8
---

## What

The software on the server was written by Claude Code, and lives in one repository:

| Piece | What it is |
|---|---|
| [Prelude of Light](../../prelude-of-light/overview/) | The Discord bot and the mesh-only dashboard |
| Shared code | Status, schedule, checkups, events and device code used by both |
| The vault mirror | The one-way copy of Luca's notes ([Bottom of the Well](../../more/bottom-of-the-well/)) |
| Host scripts | The weekly checkup, pushing its report, and the heartbeat |

## How it's built

- **Python**, with the dashboard on the standard library only: no third-party packages, no CDN, works offline.
- **Tested with pytest**: 178 tests as of [2.1.8](../changelog/#218-2026-12-12), each with its own temporary state folder, including checks that the dashboard never listens on the whole network and that no address or host name can reach a Discord message.
- **A preview with fake data** runs the dashboard on a laptop with scenarios (calm, busy, waking, trouble), so it can be changed and checked without touching the Pi.
- **Deployed from git**: develop on a laptop or with Claude Code, push, merge, then pull and rebuild on the Pi. Secrets stay in an environment file on the Pi and never enter the repository.
- **Every change ships with its docs**: a changelog entry, deploy steps, a maintenance guide per piece, and one handoff file per task, so a later session can maintain it without the conversation that built it.

---
title: "How it's built"
description: "Prelude of Light: two containers, shared code, files for state, and the rules that keep it lean."
devText: true
sidebar:
  order: 4
---

## Shape

| Piece | What |
|---|---|
| Bot | A container running discord.py, plus a small HTTP receiver for alerts |
| Dashboard | A container running a Python standard-library web server and a static front end with a small JSON API |
| Shared code | Status, schedule, checkups, events, devices and history, used by both |
| State | Small JSON files in a shared folder: the busy flag, a wake or sleep in progress, the event log, 24 hours of history, the bot's heartbeat |

The two containers never call each other; they only share those files. Both use host networking, which Wake-on-LAN broadcasts need.

## The sampler

A thread in the dashboard takes one sample a minute and keeps 24 hours (about 1,440 rows): the Pi's numbers from cheap system files, pings to each device that's due, and a check of each service's port. It saves to disk every few minutes, so a redeploy keeps the curves. Gaps (the dashboard was down) show hatched on the timeline.

## Rules that must not break

1. The dashboard uses the Python standard library only, loads nothing from a CDN, and works offline.
2. It listens on the loopback address only and is published on the mesh deliberately; a test enforces it.
3. Every action needs a custom request header, which blocks cross-site form posts.
4. Discord and the dashboard can only wake, sleep, and set or clear the busy flag.
5. No automatic sleeps.
6. Logging an event never breaks the action it records.
7. Keep the Pi lean: cheap reads, parallel pings with short timeouts.
8. Both themes and phone width for anything visible.

## Tests and preview

- pytest covers the shared code, the dashboard and the bot; each test gets its own state folder.
- A preview script runs the dashboard on a laptop with fake data and four scenarios (calm, busy, waking, trouble), with working buttons, so the dashboard can be changed without the Pi.

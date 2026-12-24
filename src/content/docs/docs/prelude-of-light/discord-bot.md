---
title: "Discord bot"
description: "Prelude of Light: the slash commands, alerts and messages the bot posts."
devText: true
sidebar:
  order: 2
---

The bot lives on Luca's private Discord server. Its commands are named after songs from *Ocarina of Time*.

## Commands

| Command | Does |
|---|---|
| `/requiem` | Wakes the gaming PC (the Spirit Temple), then confirms by ping |
| `/lullaby` | Puts it to sleep, refused while it's busy, then confirms |
| `/busy` and `/free` | Sets the busy flag for a number of minutes with a reason, or clears it |
| `/sunsong` | A short status: the PC, the Pi, the containers, the vault mirror and the next maintenance job |
| `/songoftime` | The weekly schedule with what's next, the last checkup, and the latest report with a link |
| `/gossip` | Recent events from the Gossip Stones log |
| `/temples` | Pings every device now and says which answer |
| `/watchtower` | A private preview of the weekly update summary |
| `/songofstorms` | A hint for redeploying (it never runs anything) |

Discord can only wake, sleep, and set or clear the busy flag. Nothing else can be run from it.

## Messages it posts on its own

- **Alerts.** Uptime Kuma and Watchtower send their notifications to a small receiver in the bot, which posts them as readable embeds and mentions everyone when something goes down. A plain webhook is the fallback.
- **The weekly update summary**: one message per Watchtower run, including when there were no updates.
- **Health checkups**, only when something is amber or red, and each new two-weekly report once, with a link button. Messages are built from findings and numbers only, never raw report text, so no address or host name can reach Discord.
- **A restart notice** when the Pi itself has just booted outside the scheduled reboot.

Every wake, sleep, busy flag, alert and update run is also written to the Gossip Stones log, with where it came from.

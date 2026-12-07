---
title: "7. Monitoring and alerts"
description: "Temple of Time: uptime, latency, a heartbeat, and alerts in Discord."
devText: true
sidebar:
  order: 7
---

## What

Three layers, from minutes to weeks:

| Layer | What it catches |
|---|---|
| Uptime Kuma and Smokeping | Something is down right now, or the network is slow |
| A heartbeat | The whole server has stopped answering |
| Song of Time checkups | Slow trends: disk filling, memory tightening, wear, pending updates |

## How it works

- **Alerts go to Discord.** Uptime Kuma and Watchtower send their notifications to a small receiver in the bot, which turns them into readable Discord messages and mentions everyone when something goes down. If the bot can't post, a plain webhook is the fallback.
- **The heartbeat** pings an outside service ([Healthchecks](https://healthchecks.io)) every few minutes. If the pings stop, the outside service sends the alert, which works even when the Pi itself is the thing that's down.
- **A restart notice.** When the bot starts and the Pi itself has only just booted, it posts that the server restarted unexpectedly and how long it was down (scheduled reboots are only logged).
- **The dashboard** shows the server's health live, with a banner and a count in the tab title when something needs attention.
- **[Song of Time](../../more/song-of-time/)** records a weekly checkup and writes a report on the trends every two weeks.

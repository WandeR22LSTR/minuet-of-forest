---
title: "Song of Time"
description: "Weekly health checkups of Luca's home server, and a report on the trends every two weeks."
devText: true
sidebar:
  order: 4
---

Song of Time keeps an eye on Luca's home server ([Temple of Time](../../temple-of-time/overview/)) over weeks rather than minutes. Monitoring catches something that is down right now; Song of Time catches the slow things, like a disk filling up or memory getting tighter.

## What it does

- **A weekly checkup.** Once a week the server runs a checkup and saves a plain-text report: temperatures at idle and under load, throttling, memory, disk use and SSD health, containers and restarts, failed services, pending updates, and new errors in the logs. Each report ends with a short machine-readable summary.
- **A report every two weeks.** A scheduled Claude Code task reads the new checkups, judges the trends against set thresholds (amber and red), and marks a steady rise as a warning before it crosses a line.
- **Fixes are checked, not assumed.** A fix log lists what Luca changed on the server since the last report. The report says which fixes the checkups confirm, which they contradict, and which are still open.
- **Delivered to the dashboard and Discord.** The server's dashboard shows the latest checkup and report, and the Discord bot ([Prelude of Light](../../prelude-of-light/overview/)) posts each new report.

## How it's built

- A shell script on the server writes the report and pushes it to a private repository.
- The reviewer never reaches the server. Every fix it suggests is a command for Luca to run, labelled with where it runs.
- Each report is written by a fresh Claude Code session that a launcher session starts. The first attempt was a scheduled task on its own, but it started without the repository and couldn't reach GitHub ([2.1.3](../../temple-of-time/changelog/#213-2026-11-23)).

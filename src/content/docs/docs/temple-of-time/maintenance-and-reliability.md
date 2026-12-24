---
title: "9. Maintenance and reliability"
description: "Temple of Time: updates, reboots, logs, and what failed."
devText: true
sidebar:
  order: 9
---

## What

A weekly maintenance window does the routine work in order: container updates, the Watchtower summary, the health checkup, a reboot of the Pi, a restart of the gaming PC, and reminders to put it back to sleep. System packages update unattended.

## How it works

- **Persistent logs.** The system journal is kept across reboots, with a size cap, so a crash can still be read about afterwards.
- **The checkup is read-only.** It changes nothing except refreshing the package lists and writing its report.
- **A fix log.** What Luca changes on the server after a report is written down with what the next checkup should show, and the next report says whether the checkups confirm it.

## What went wrong

- **Power cuts and a missing clock.** With no real-time clock, the Pi boots with the wrong time after a power cut. The restart notice waits until the clock has passed the last heartbeat before it measures how long the server was down ([2.0.0](../changelog/#200-2026-11-18)).
- **A script that only worked by hand.** The checkup's push script ran fine with `sudo` but failed from the system's scheduler, whose search path doesn't include the system tools folder. One week's checkup was saved but never pushed, and the next report found nothing new. The script now sets its own path, like the checkup itself ([2.1.4](../changelog/#214-2026-12-01)).
- **The same script, failing silently.** The next week's push failed too. The scheduler starts in a folder the script's user can't open, and the error was hidden, so the script stopped without a word. It now starts from a folder it can read and logs any line that fails ([2.1.7](../changelog/#217-2026-12-06)).
- **An under-voltage check that no longer existed.** A newer kernel removed the file the dashboard read for power warnings. It now reads the voltage sensor instead, and still uses the old file on older kernels ([2.0.1](../changelog/#201-2026-11-18)).

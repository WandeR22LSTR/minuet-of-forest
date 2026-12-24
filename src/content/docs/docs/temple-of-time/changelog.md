---
title: "Changelog"
description: "Temple of Time: every release of the server's software, newest first."
devText: true
sidebar:
  order: 99
---

Releases of the Temple of Time repository: the [Prelude of Light](../../prelude-of-light/overview/) bot and dashboard, the vault mirror and the host scripts. Before 2.0.0 the repository was called Prelude of Light.

## 2.1.11 (2026-12-18)
- Fix log: the SSD's temperature after a change to the fan curve, kept as something to watch.

## 2.1.10 (2026-12-15)
- **The first Song of Time report started by the schedule itself** (Report No. 3). The checkup before it reached GitHub with no help.
- Fix log: the SSD runs warm, and the fan curve was changed to cool it.

## 2.1.9 (2026-12-13)
- Dashboard: stronger text contrast in both themes, an "All well" line when nothing is wrong, and shorter container and schedule lists.

## 2.1.8 (2026-12-12)
- Fixes from a review of the whole repository. Among them: a checkup is never read half-written, an unexpected restart is still reported after a long outage, and the dashboard says when its data is stale.
- 178 tests.

## 2.1.7 (2026-12-06)
- Fix: the checkup's push script starts from a folder it can read, and logs any failure. It had failed without a message, so another week's checkup was saved but not pushed.

## 2.1.6 (2026-12-01)
- Dashboard: the Containers card tracks the containers that support other projects alongside the bot and dashboard, and the status command and restart notice check them too.
- Claude Code sessions can now deploy the bot and dashboard on the Pi themselves, within strict limits.

## 2.1.5 (2026-12-01)
- Fix log: an SSD wear baseline, so the next report can trend it.

## 2.1.4 (2026-12-01)
- Fix: the checkup's push script sets its own search path. From the scheduler it failed, so one week's checkup was saved but never pushed.
- Report No. 2 written.

## 2.1.3 (2026-11-23)
- Song of Time report task moved to a scheduled Claude Code launcher, which starts each run with the reports repository checked out.

## 2.1.2 (2026-11-22)
- **The first Song of Time report.**
- A fix log of what was changed on the server after each report, which the next report checks against the checkups.

## 2.1.0 (2026-11-18)
- **Song of Time checkups.** The Pi checks itself weekly and pushes the report to a private repository. Every two weeks a scheduled Claude task writes a report on the trends.
- Dashboard: checkup verdicts and the latest report on the Song of Time card; red findings in the banner for a week.
- Bot: a weekly checkup is posted only when something is off; each new report is posted once.

## 2.0.2 (2026-11-18)
- A hand-built mail bridge container is treated like the bot and dashboard in the weekly update summary.

## 2.0.1 (2026-11-18)
- Dashboard: the power row works on newer kernels by reading the voltage sensor.

## 2.0.0 (2026-11-18)
- **The repository becomes Temple of Time**, the home server's repository; Prelude of Light stays the name of the bot and dashboard.
- Dashboard: Spirit Temple card with how long it's been awake or asleep, a 24-hour timeline and busy controls; Pi card with load, swap, network and power, with 24-hour sparklines; new Song of Time, Chamber of Sages, Bottom of the Well and Gossip Stones cards; a trouble banner; live status on each link; the changelog inside the dashboard.
- Bot: `/songoftime`, `/gossip`, `/temples`; a notice after an unexpected restart of the Pi.
- A preview script runs the dashboard with fake data.

## 1.3.0 – 1.3.4 (2026-11-16)
- The vault mirror runs every couple of minutes, so notes can be refreshed mid-conversation, with a status branch saying when it last ran.
- Failure notices are rate-limited; the Song of Storms skill text lives in the repository.
- Documentation index and maintenance guides.

## 1.2.0 (2026-11-15)
- **Vault mirror**: a one-way, text-only mirror of Luca's Obsidian vault to a private repository, with a guard against mass deletes.

## 1.1.0 – 1.1.1 (2026-10-18)
- Redrawn Light Medallion logo, and a dashboard footer with the version.
- Watchtower notifications summarized once per run; a message when there were no updates.
- Versioning and this changelog.

## 1.0.0 (2026-10-13)
- Discord bot: wake and sleep the gaming PC (confirmed by ping, refused while busy), the busy flag, status.
- Alert receiver for Uptime Kuma and Watchtower.
- Mesh-only dashboard: links, live status, wake and sleep buttons, an info page.
- Two themes and the Light Medallion logo.

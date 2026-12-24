---
title: "Dashboard"
description: "Prelude of Light: the mesh-only web dashboard, card by card."
devText: true
sidebar:
  order: 3
---

The dashboard is a small web page served only on Luca's private mesh network. It works offline, loads nothing from outside, and comes in two themes (a dark Zelda blue and a light Temple of Time white) that work at phone width.

## Cards

| Card | Shows |
|---|---|
| Spirit Temple | Whether the gaming PC is awake, for how long, a 24-hour timeline, and Wake, Sleep and Mark busy… buttons |
| Temple of Time | The Pi's temperature, memory, swap, load, disk, network rate and power warnings, with 24-hour sparklines |
| Containers | Each container's state and uptime; a stopped one turns red here and in the banner |
| Song of Time | The weekly maintenance schedule, the latest checkup's verdict and findings, and the latest report's headline with a link |
| Chamber of Sages | One platform per device in the chamber's order: lit when the device answers, dim when it doesn't, bare stone when it has no device yet |
| Bottom of the Well | Whether the vault mirror is running and when it last pushed |
| Gossip Stones | The newest events: wakes, sleeps, busy flags, alerts, updates |
| Links | A tile per service, each with a live status dot and response time |

A **trouble banner** and a count in the tab title appear when something needs attention: a stopped container, a hot Pi, under-voltage, a stalled mirror, a red checkup finding, or a disruptive maintenance job within the hour. When nothing is wrong, the same place shows a green "All well" line ([2.1.9](../../temple-of-time/changelog/#219-2026-12-13)). The changelog is a page inside the dashboard.

## How the layout was chosen

For the 2.0.0 redesign, Claude Code built the competing layouts side by side and showed them to Luca as labelled screenshots. Luca's picks ([2.0.0](../../temple-of-time/changelog/#200-2026-11-18)):

| Question | Chosen | Not chosen |
|---|---|---|
| What comes first | Status cards | Links first |
| A summary strip under the header | None | Plain pills, or hearts and a magic meter |
| Devices | The Chamber of Sages | A plain list |
| The Pi's history | Sparklines inside its card | A separate chart card |
| Busy controls | Mark busy only | Sleeping the PC when the time runs out |

## The Chamber of Sages

The sages are drawn as one SVG scene in perspective, with light shafts and drifting motes for the devices that answer. On wide screens the labels sit around the scene; on phones they become a legend underneath. The animations stop for anyone who prefers reduced motion.

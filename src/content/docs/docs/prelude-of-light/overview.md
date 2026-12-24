---
title: "Overview"
description: "Prelude of Light: the Discord bot and dashboard for Luca's home server."
devText: true
sidebar:
  order: 1
---

Prelude of Light is the face of Luca's home server, [Temple of Time](../../temple-of-time/overview/): a Discord bot and a dashboard, named after the song that warps Link back to the Temple of Time. Both can wake and sleep the gaming PC, show the server's health, and say when something needs attention.

## What it does

- **Wake and sleep the gaming PC from anywhere**, confirmed by a ping, with a busy flag that blocks sleep while something long is running.
- **Show the server at a glance**: the PC's state with a 24-hour timeline, the Pi's temperature, memory, load, network and power with 24-hour sparklines, the containers, the weekly maintenance schedule, the vault mirror and recent events.
- **Turn alerts into readable messages** in Discord, from uptime monitoring, container updates, the weekly health checkup and the report every two weeks.
- **Notice when the Pi restarts unexpectedly**, and say how long it was down.

## Pages

- [Discord bot](../discord-bot/): the commands and the messages it posts on its own.
- [Dashboard](../dashboard/): every card and where its data comes from.
- [How it's built](../how-its-built/): the containers, the shared code, the rules and the tests.

Its releases share the Temple of Time repository's version numbers; see the [Temple of Time changelog](../../temple-of-time/changelog/).

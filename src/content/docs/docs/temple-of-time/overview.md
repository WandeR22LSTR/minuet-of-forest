---
title: "1. Overview"
description: "Temple of Time: my Raspberry Pi home server, and everything I built on top of it."
devText: true
sidebar:
  order: 1
---

Temple of Time is my home server: a Raspberry Pi 4 that runs a handful of self-hosted services and the software I wrote for it. It started from one goal, waking my gaming PC and streaming games from it from anywhere, and grew from there.

## What it does

- **Reaches home securely from anywhere.** A private mesh network connects my devices without opening any ports on the home router.
- **Wakes and sleeps the gaming PC remotely**, from Discord or a dashboard, and refuses to put it to sleep while it's busy.
- **Runs self-hosted services** in Docker: file sync, uptime and latency monitoring, a budgeting app, container management and automatic updates.
- **Watches itself.** Alerts reach Discord, a weekly checkup records the server's health, and a report every two weeks looks at the trends ([Song of Time](../../more/song-of-time/)).
- **Mirrors my notes.** A one-way, text-only copy of my Obsidian vault goes to a private repository ([Bottom of the Well](../../more/bottom-of-the-well/)).

## The shape of it

| Layer | What |
|---|---|
| Hardware | A Raspberry Pi 4 with 2 GB of RAM and an SSD, running Raspberry Pi OS |
| Network | A Tailscale mesh network, with the Pi as the bridge into the home network |
| Services | Syncthing, Uptime Kuma, Smokeping, Actual, Portainer and Watchtower, each in its own container |
| My software | [Prelude of Light](../../prelude-of-light/overview/) (a Discord bot and a dashboard), the vault mirror, and host scripts for checkups and heartbeats |

Everything custom lives in one git repository, is written in Python or shell, is covered by tests, and is deployed by pulling and rebuilding on the Pi.

## The cast

Every device is named after a temple from *Ocarina of Time*. The Pi is the Temple of Time, the Windows gaming PC is the Spirit Temple, the MacBook is the Shadow Temple and the phone is the Forest Temple. The Switch and Steam Deck (Fire and Water) aren't on the network yet.

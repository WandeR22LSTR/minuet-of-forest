---
title: "5. Services"
description: "Temple of Time: what runs on the server and why."
devText: true
sidebar:
  order: 5
---

## What

The services on the Pi, each in its own Docker container.

| Service | Job | Why this one |
|---|---|---|
| Syncthing | Keeps folders in sync between devices, peer to peer | No cloud in the middle; also feeds the one-way copy of my notes |
| Uptime Kuma | Checks that services and devices answer, and alerts when one doesn't | Simple, self-hosted, and its alerts can go to a webhook |
| Smokeping | Records network latency over time | Shows whether a slow evening is the network or something else |
| Actual | Budgeting | Self-hosted, so my finances stay on my own hardware |
| Portainer | A web view of the containers | Quick checks and logs without a terminal |
| Watchtower | Updates the containers' images automatically, once a week | Security fixes arrive without me remembering to pull them |
| Prelude of Light | My Discord bot and dashboard | See [Prelude of Light](../../prelude-of-light/overview/) |

A few more containers support other projects, such as a mail bridge for a separate email tool.

## Why containers

Each service carries its own dependencies, updates without touching the others, and can be rebuilt from a single file if something goes wrong.

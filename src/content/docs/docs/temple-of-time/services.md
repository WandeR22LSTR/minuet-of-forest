---
title: "5. Services"
description: "Temple of Time: what runs on the server."
devText: true
sidebar:
  order: 5
---

## What

The services on the Pi. Syncthing runs directly on the Pi; the rest each run in their own Docker container.

| Service | Job |
|---|---|
| Syncthing | Keeps folders in sync between devices, peer to peer. It also feeds the one-way copy of Luca's notes |
| Uptime Kuma | Checks that services and devices answer, and alerts through the Discord bot when one doesn't |
| Smokeping | Records network latency over time. Comparing the local and internet readings shows whether a slow patch comes from the router or the provider |
| Actual | Budgeting |
| Portainer | A web view of the containers |
| Watchtower | Updates the containers' images automatically, once a week |
| Prelude of Light | The Discord bot and dashboard ([Prelude of Light](../../prelude-of-light/overview/)) |

A few more containers support other projects, such as a mail bridge for a separate email tool.

## Why containers are disposable

Each containerized service keeps its data in a folder on the SSD, outside its container. A container can be deleted and recreated to update or reconfigure it, and the data stays.

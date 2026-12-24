---
title: "3. Networking"
description: "Temple of Time: a mesh VPN instead of port forwarding, and how remote access works."
devText: true
sidebar:
  order: 3
---

## What

Luca's gaming PC, laptop and phone are on a private Tailscale mesh network with the Pi. The Pi also acts as a subnet router, so devices on the mesh can reach things on the home network that can't run Tailscale themselves.

## Why

So the devices can reach each other securely without opening any ports on the home router.

## How it works

- Each device signs in to the mesh and gets its own private address on it.
- The Pi advertises the home network as a route, so the gaming PC's local address can be reached from anywhere on the mesh. A sleeping PC drops off the mesh itself, so the home network is the way to wake it (see [Remote wake and sleep](../remote-wake-and-sleep/)).
- The dashboard is published only on the mesh with Tailscale Serve, which also gives it HTTPS.
- Services that only need to be seen by the server itself listen on the loopback address.

## What went wrong

- **Host networking widens what "listen everywhere" means.** Containers that send broadcasts need Docker's host networking, and with it a service told to listen on every address is reachable from the whole home network. The dashboard binds to the loopback address only, and a test makes sure it stays that way.

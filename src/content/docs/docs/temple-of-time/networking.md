---
title: "3. Networking"
description: "Temple of Time: a mesh VPN instead of port forwarding, and how remote access works."
devText: true
sidebar:
  order: 3
---

## What

Every device I use is on a private Tailscale mesh network. The Pi also acts as a subnet router, so devices on the mesh can reach things on the home network that can't run Tailscale themselves.

## Why

Port forwarding opens a door on the home router for anyone on the internet to knock on. A mesh VPN opens nothing: devices find each other through the coordination service and connect directly and encrypted. It also works the same from home, from campus or from a phone on mobile data.

## How it works

- Each device signs in to the mesh and gets its own private address on it.
- The Pi advertises the home network as a route, so from anywhere on the mesh I can reach the gaming PC's local address, which is what Wake-on-LAN needs (see [Remote wake and sleep](../remote-wake-and-sleep/)).
- The dashboard and other web pages are published only on the mesh with Tailscale Serve, which also gives them HTTPS. Nothing on the server is reachable from the open internet.
- Services that only need to be seen by the server itself listen on the loopback address.

## What went wrong

- **Host networking widens what "listen everywhere" means.** Containers that send broadcasts need Docker's host networking, and with it a service told to listen on every address is reachable from the whole home network. The dashboard binds to the loopback address only, and a test makes sure it stays that way.

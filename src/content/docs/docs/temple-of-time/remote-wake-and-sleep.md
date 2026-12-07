---
title: "4. Remote wake and sleep"
description: "Temple of Time: waking and sleeping the gaming PC from anywhere."
devText: true
sidebar:
  order: 4
---

## What

From Discord or the dashboard I can wake the gaming PC (the Spirit Temple) and put it back to sleep, from anywhere. This was the reason the server exists: wake the PC, stream games from it, and let it sleep again afterwards.

## Why it needs the Pi

Wake-on-LAN works by broadcasting a "magic packet" containing the PC's network card address. Broadcasts don't cross the internet or a VPN; they only reach machines on the same local network. The Pi is always on and always on that network, so it sends the packet on my behalf.

## How it works

- **Wake** (`/requiem`, after the Requiem of Spirit): the Pi broadcasts the magic packet, then pings the PC a little later and edits its reply to say whether it woke.
- **Sleep** (`/lullaby`, after Zelda's Lullaby): a small Sleep-on-LAN listener on the PC waits for the same kind of packet with the address reversed, and puts the PC to sleep. The Pi pings again to confirm.
- **The busy flag.** `/busy` with a time and a reason (or "Mark busy…" on the dashboard) blocks sleeping until it expires or `/free` clears it, so a long download or render is never cut off.
- **No automatic sleeps.** Every sleep is asked for and respects the busy flag.
- Both front ends share one wake and sleep sequence, and a wake or sleep in progress shows in both.

## What went wrong

- **Broadcasts from a container.** Docker's default network can't send a broadcast onto the home network. The bot's container uses host networking for that reason.

---
title: "2. Hardware"
description: "Temple of Time: the Raspberry Pi it runs on, and what that means for the software."
devText: true
sidebar:
  order: 2
---

## What

A Raspberry Pi 4 with 2 GB of RAM, booting Raspberry Pi OS (Trixie, 64-bit) and storing everything on an SSD.

## What it means in practice

- **Memory is the tight resource.** With 2 GB shared by every service, the project's rules are to keep containers lean, prefer the Python standard library, and run no heavy builds on the Pi. This website, for example, is built on a laptop or in GitHub Actions.
- **There's no real-time clock.** After a power cut, the Pi's clock is wrong until it reaches a time server. Anything that compares times right after boot has to wait for that first (see [Maintenance and reliability](../maintenance-and-reliability/)).
- **Temperature and power are worth watching.** The dashboard shows the CPU temperature and any under-voltage warning, and the weekly checkup runs a short load test to record the temperature at idle, under load and after cooling down.
- **SSD wear is tracked** from its own health data, starting from a baseline taken in [2.1.5](../changelog/#215-2026-12-01), so the reports can follow the trend.

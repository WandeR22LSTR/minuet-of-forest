---
title: "Privacy and principles"
description: "Minuet of Forest: what the site never does, and how that's checked."
devText: true
sidebar:
  order: 4
---

## Principles

- **No trackers, no analytics, no third-party scripts, no CDN fonts.** Everything, fonts and maths included, is self-hosted, and the site works offline once built.
- **No paid services.** It's built in GitHub Actions and hosted on GitHub Pages for free.
- **Accessible first.** Readable at phone width, usable by keyboard, and checked with axe on every build.
- **A public repository.** Every file in it can be read by anyone, so nothing private goes in.

## The privacy scan

A script scans every file in the repository and the built site for things that must never be published: IP and MAC addresses, private network and host names, SSH aliases, webhooks, long numeric IDs, token formats, private keys, phone numbers, times of day and scheduler lines. Any hit fails the build.

## My private projects

Several of my projects are private. Their pages here are written from their own repositories with addresses, names of machines, schedules and anything else on that list left out. My private site, [Nocturne of Shadow](../../more/nocturne-of-shadow/), has one general page and a hidden medallion in the footer that leads only to its login page.

## Development notes

Project docs written with Claude Code during development, rather than by me, carry a small note at the top saying so.

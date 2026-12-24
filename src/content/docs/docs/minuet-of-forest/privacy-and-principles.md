---
title: "Privacy and principles"
description: "Minuet of Forest: what the site never does, and how that's checked."
devText: true
sidebar:
  order: 4
---

## Principles

- **No trackers, no analytics, no third-party scripts, no CDN fonts.** Everything, fonts and maths included, is self-hosted, and the site works offline once built. One exception, Luca's choice: class videos on the Japanese pages are click-to-play, and nothing loads from YouTube until a visitor presses play ([0.9.10](../changelog/#0910-2026-12-10)).
- **No paid services.** It's built in GitHub Actions and hosted on GitHub Pages for free.
- **Accessible first.** Readable at phone width, usable by keyboard, and checked with axe on every build.
- **A public repository.** Every file in it can be read by anyone, so nothing private goes in.

## The privacy scan

A script scans every file in the repository and the built site for things that must never be published: IP and MAC addresses, private network and host names, SSH aliases, webhooks, long numeric IDs, token formats, private keys, phone numbers, times of day and scheduler lines. Any hit fails the build.

## Private projects

Several of Luca's projects are private. Their pages here are written from their own repositories with addresses, names of machines, schedules and anything else on that list left out. Luca's private site, [Nocturne of Shadow](../../more/nocturne-of-shadow/), has one general page and no link. A hidden medallion in the footer is kept for it, switched off for now.

## Who writes what

The project docs are written by Claude Code, and a small note at the top of each page says so. They cover what each project is, how it was built, and the model's reasoning along the way. Where the records show a decision was Luca's, the page says that too, and a reason nobody wrote down is left out.

---
title: "Bunny Hood"
description: "Speeding up and cleaning out Luca's digital life, starting with a YouTube extension."
devText: true
sidebar:
  order: 2
---

Bunny Hood is a small project for speeding up and cleaning out Luca's digital life, named after the mask that makes Link faster. Its first piece is a browser extension for Vivaldi.

## The extension

- **Exact resume.** YouTube's own resume point drifts a couple of minutes back. The extension saves the real position of long videos every few seconds and returns there when the video opens, with a small notice offering YouTube's time instead.
- **Long watches.** A hand-picked library of long videos, with progress, last watched, Resume and Mark finished. Nothing joins or leaves the list on its own.
- **Handles the edge cases.** Timestamp links from elsewhere, YouTube moving the player in the first seconds, ads and live streams (never tracked), and tabs left paused while the video was watched further somewhere else.
- **Private by default.** Positions and the library stay in the browser's local storage. Only thumbnails load from YouTube.

## How it's built

- Plain JavaScript, no build step, loaded as an unpacked extension.
- The rules of what to track and where to start are kept apart from the page code, and covered by Node's built-in test runner.
- Its golden tan and plum theme, light and dark, comes from the shared design tokens in [Ice Cavern](../../ice-cavern/overview/), and its logo from the same logo engine as this site.

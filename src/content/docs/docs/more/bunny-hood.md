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
- **Handles the edge cases.** Timestamp links from elsewhere, YouTube moving the player in the first seconds, ads and live streams (never tracked), YouTube jumping back by itself early on, and tabs left paused while the video was watched further somewhere else.
- **Private by default.** Positions and the library stay in the browser's local storage. Only thumbnails load from YouTube.

## How it's built

- Plain JavaScript, no build step, loaded as an unpacked extension.
- The rules of what to track and where to start are kept apart from the page code, and covered by Node's built-in test runner.
- Its golden tan and plum theme, light and dark, comes from the shared design tokens in [Ice Cavern](../../ice-cavern/overview/), and its logo from the same logo engine as this site.

## Why it works this way

- **Watching comes first.** Until 0.2.5 a video could play for a few seconds and then jump back, which Luca reported. The extension started late and mistook the seconds already watched for a wrong start. It now runs from the start of the page, and once someone has watched for a second and a half it only offers the saved spot.
- **The notice carries its own copy of the theme's colours.** Loading the theme file on YouTube would let the page detect the extension. A test fails if the two drift apart.
- **Every long video's position is saved**, not only those in the library, so one added later already knows its place. This was Luca's decision, and a setting can limit it to the library.
- **Wider cleanups are on hold.** Files, notes and the phone were part of the first idea, but may not fit this project.

---
title: "Serenade of Water"
description: "Ice Cavern: Luca's study queue, saved to GitHub from the browser and kept current by scheduled Claude runs."
devText: true
sidebar:
  order: 3
---

Serenade of Water is Luca's study queue: everything due, in due-date order with anything past due on top. It started as a page in a Claude chat (as Study Horizon) and moved into the hub, where it's saved in a git branch.

## What it does

- **The queue.** Items in due-date order, with notes that unfold, quick capture, triage notes, tick and reopen, and editing.
- **Kept current.** Scheduled Claude runs read Luca's email and calendar, update the queue, and write a short message: a check every weekday morning and a full rebuild once a week.
- **Messages in Discord.** Each run's message arrives under the Serenade of Water name in the same channel as the home server's alerts, and at the top of the queue page.

## How it works

- **The data is a branch.** One JSON file per item and per log entry lives on a data-only branch of the hub's repository, with its own rules and history, never merged with the code.
- **The browser talks to GitHub directly.** The queue page reads and saves through GitHub's API with a token kept in that browser only. The home server only serves static files, and nothing has to reach it from outside.
- **An inbox for changes.** Scheduled runs and chats add one small file listing the changes they want; a GitHub Action applies it, refreshes a snapshot, and posts the run's message to Discord through a webhook.
- **Save failures are handled.** A failed save shows a banner, rolls back and offers to retry; a conflicting change is re-read and re-applied.
- **Developed against a stand-in.** A small mock of GitHub's API lets the page be built and tested without a token.

## Why it works this way

- **The data is on GitHub, not the home server**, because the scheduled runs happen in the cloud and can't reach anything on the private mesh.
- **Due dates decide the order.** An earlier version scored items by priority, and later ones suggested what to do next and showed effort estimates. All of that is gone: Luca had the score removed because it didn't match reality, and the suggestion and estimates went in [0.2.4](../changelog/#024-2026-11-20) and [0.2.5](../changelog/#025-2026-11-20).
- **Each run is a fresh session.** The first version kept one long session going, but its context grew with every run, so it wouldn't have lasted.

## What went wrong

- **Scheduled tasks can't always reach a repository.** A scheduled run that starts without the repository attached can't add it unattended, and cloud runs can't reach Discord directly. The runs now go through a launcher session that starts each one with the repository attached, and the Action does the posting.
- **Ticks that looked saved.** When GitHub rejected the browser's token, the page still let items be ticked, and nothing was sent. The queue now turns read-only and says so ([0.2.7](../changelog/#027-2026-12-12)).

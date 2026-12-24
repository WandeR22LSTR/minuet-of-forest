---
title: "6. Containers and updates"
description: "Temple of Time: Docker, Portainer, automatic updates and how they're reported."
devText: true
sidebar:
  order: 6
---

## What

Every service except Syncthing runs in Docker. Watchtower updates their images once a week, during a quiet maintenance window, and the Discord bot reports what it did.

## Why there's a summary

Automatic updates need a notification path. Before [1.1.0](../changelog/#110--111-2026-10-18), Watchtower's messages were passed on one by one, and a week without updates sent nothing at all. The bot now sends one message per run, says when there were no updates, and warns if Watchtower itself isn't running.

## How it works

- **Watchtower** pulls new images and recreates the containers that have them.
- **The bot summarizes each run** in one Discord message. A slash command previews that message.
- **The project's own containers are built locally** from the repository (the bot, the dashboard, and a hand-built mail bridge), so Watchtower can't update them and complains about each one on every run. The summary filters out those expected messages so a real problem still stands out.
- **Deploying the project's own software** is a `git pull` and a Docker Compose rebuild on the Pi, followed by a check that the dashboard reports the new version.

## What went wrong

- **The build cache grows quietly.** Rebuilding images on the Pi left gigabytes of old build layers behind; the first [Song of Time](../../more/song-of-time/) report ([2.1.2](../changelog/#212-2026-11-22)) pointed it out, and a prune freed about 3 GB.

---
title: "6. Containers and updates"
description: "Temple of Time: Docker, Portainer, automatic updates and how I hear about them."
devText: true
sidebar:
  order: 6
---

## What

Every service runs in Docker. Watchtower updates their images once a week, during a quiet maintenance window, and the Discord bot reports what it did.

## Why

Automatic updates keep security fixes flowing, but an update that happens silently is an update nobody can blame when something breaks. Every update needs a notification path.

## How it works

- **Watchtower** pulls new images and recreates the containers that have them.
- **The bot summarizes each run** in one Discord message, instead of one notification per container, and says so when there were no updates at all, so silence never has to be guessed at. A slash command previews that message.
- **My own containers are built locally** from the repository (the bot, the dashboard, and a hand-built mail bridge), so Watchtower can't update them and complains about each one on every run. The summary filters out those expected messages so a real problem still stands out.
- **Deploying my own software** is a `git pull` and a Docker Compose rebuild on the Pi, followed by a check that the dashboard reports the new version.

## What went wrong

- **The build cache grows quietly.** Rebuilding images on the Pi left gigabytes of old build layers behind; a checkup spotted the disk use and a prune freed several gigabytes.

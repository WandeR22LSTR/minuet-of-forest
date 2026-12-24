---
title: "How it's built"
description: "Ice Cavern: the stack, the checks and the deploy."
devText: true
sidebar:
  order: 5
---

- **Astro, static output.** The whole hub is a folder of static files; even Serenade of Water's saving happens in the browser.
- **Keyboard and gamepad navigation** in one small script: a screen opts in by marking its group of choices and each choice, and says where Escape goes.
- **Checks:** a WCAG contrast check of every theme's text colours, and tests of the queue's rules, its saving and its page against the mock GitHub API.
- **Deploys** with one script that builds on Luca's PC and copies the files to the home server, which serves them on the mesh network only.
- **Handoffs.** The hub keeps the handoff files that pass work between Claude sessions across the project family.
- **Versioned** like the other projects: the version in the footer, and a changelog entry with every release.

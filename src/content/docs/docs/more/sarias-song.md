---
title: "Saria's Song"
description: "A Windows tray app that turns Luca's monitors into a calm, forest-themed screensaver with live stats."
devText: true
sidebar:
  order: 0
---

Saria's Song is a small Windows tray app whose icon is a Hylian spiral. Click it, or press a shortcut, and a dark, calm screensaver fills every monitor: a big clock, slow green fireflies, and panels held up by bare branches showing network speed, transfers, and CPU and graphics card use. It keeps the PC awake while it's up, so long downloads and uploads finish.

## What it does

- **A screensaver on demand.** It's not an idle timer: it starts when asked, and any key, mouse move or click closes it, after a short grace period.
- **Live panels.** Download and upload speed with a two-minute graph; how fast chosen programs are moving data (estimates, marked as such, since Windows doesn't report a program's network use on its own); CPU use, and the graphics card's use, temperature and memory.
- **Keeps the PC awake, politely.** It blocks only idle sleep while it's on screen and lets go the moment it closes. A deliberate sleep still works, and it never changes power plans or sleep settings.
- **Starts itself when a game stream ends**, so the desktop isn't left showing on a remote screen.
- **Looks to choose from.** The forest, five painted temple scenes, or a classic layout with just a large centred clock.
- **Light on the PC.** It redraws only what moved, pauses while the monitors are off, and has Eco, Balanced and Smooth performance presets.
- **Settings for everything.** Clock format, colours, which panels and programs to show, the shortcut, what closes the saver, and streaming behaviour.

## How it's built

- Python, with pystray for the tray icon, pygame for drawing and Pillow for images.
- Tests run headless with pytest.
- GitHub Actions runs the tests on Windows, packages the app with PyInstaller, checks the build with a self-test, and builds an installer that needs no administrator rights. The app can update itself from a new release.

## Why it works this way

- **Streaming: a setting instead of code.** The first plan kept the screensaver on the monitors during a stream and ignored the remote player's input. It depended on how Windows arranges its displays, so it was shelved. One setting in the streaming software turns the monitors off during a stream instead, and the app only has to start afterwards.
- **The branches are real artwork.** Generated branches kept looking artificial over several rounds of mockups, so the panels use stock branch art, fitted around each one. Luca set the rule that nothing may ever cover a number.
- **The clock's glow is drawn once.** Blending it on every frame took 36% of one CPU core. Drawing it into the background, and redrawing only what changes, halved that.

## What went wrong

- **A library undid the keep-awake setting.** The drawing library made its own power request, which replaced the app's and forced the monitors to stay on. It only showed up when Luca checked Windows' list of power requests during a run. The app now stops the library from doing it, and repeats its own request every minute.
- **1.3.0 never drew the whole picture.** Redrawing only what moved left the monitors in the plain startup colour, with just the clock and the moving parts on top. 1.3.1 draws the full scene first.

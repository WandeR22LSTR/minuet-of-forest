---
title: "10. Lessons learned"
description: "Temple of Time: what the server taught me."
devText: true
sidebar:
  order: 10
---

- **Automatic updates need a notification path**, and silence should be an explicit "nothing happened", not a guess.
- **Test things the way they'll actually run.** A script run by hand isn't a script run by the scheduler.
- **Host networking changes what "listen on every address" means.** Bind to loopback and publish deliberately.
- **A Pi with no real-time clock can't trust its own time** right after a power cut.
- **Watch trends, not just outages.** Disks fill and caches grow slowly; a weekly checkup catches what an uptime monitor never will.
- **Keep secrets out of the repository from day one**, and keep a private deploy key for a repository the server pushes to.
- **Write the docs with the change**, so the next person (or session) doesn't need the conversation that produced it.

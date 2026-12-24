---
title: "10. Lessons learned"
description: "Temple of Time: lessons from building and running the server."
devText: true
sidebar:
  order: 10
---

- **Automatic updates need a notification path**, and silence should be an explicit "nothing happened", not a guess.
- **Test things the way they'll actually run.** The checkup's push script worked by hand and failed twice from the scheduler, for two different reasons ([2.1.4](../changelog/#214-2026-12-01), [2.1.7](../changelog/#217-2026-12-06)).
- **Host networking changes what "listen on every address" means.** Bind to loopback and publish deliberately.
- **A Pi with no real-time clock can't trust its own time** right after a power cut.
- **Watch trends, not just outages.** Disks fill and caches grow slowly; a weekly checkup catches what an uptime monitor never will.
- **Keep secrets out of the repository from day one**, and keep a private deploy key for a repository the server pushes to.
- **Write the docs with the change**, so a later session doesn't need the conversation that produced it.

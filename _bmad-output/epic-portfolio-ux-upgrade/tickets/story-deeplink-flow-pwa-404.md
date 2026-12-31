---
type: story
epic: epic-portfolio-ux-upgrade
id: 18
title: "Project deep-linking, clickable architecture flow layers, offline Service Worker, and 404"
status: done
state: done
after:
  - 17
covers:
  - REQ-28
  - REQ-29
okrs:
  - OKR-1
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Story 18: Project Deep-Linking, Clickable Flow Layers, Offline PWA & 404

## Acceptance Criteria

- `/projects?project=<id>` auto-expands and scrolls to that project; each card includes a `Copy link` button.
- Clicking any `.flow-node` in a project case study displays its `flowDetails` explanation.
- `@angular/service-worker` (`ngsw-config.json`) caches app shell and assets in production builds.
- Unknown routes render `NotFoundComponent` with quick links to `/`, `/projects`, `/resume`, and `/contact`.

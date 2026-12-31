---
type: story
epic: epic-portfolio-ux-upgrade
id: 14
title: "Interactive Digivice sprite states, Mini-CLI, per-route SeoService, and print/a11y polish"
status: done
state: done
after:
  - 13
covers:
  - REQ-21
  - REQ-22
okrs:
  - OKR-1
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Story 14: Interactive Digivice States, Mini-CLI, SeoService & Print/A11y Polish

## Acceptance Criteria

- Clicking `.lcd-status` or `.sprite-btn` in `ProfileCardComponent` cycles Digivice telemetry readouts with a `prefers-reduced-motion`-safe hop animation.
- `CommandPaletteComponent` supports `>_ CLI` mode (`whoami`, `stack`, `certs`, `cv`, `contact`, `help`, `clear`).
- `SeoService` updates `<meta name="description">`, OpenGraph, Twitter, and `<link rel="canonical">` across all routes including `/notes/:id`.
- `/resume` includes A4 `@page` print rules and `break-inside: avoid`; Cypress E2E asserts `h1`, meta, and `img[alt]`.

---
type: story
epic: epic-portfolio-ux-upgrade
id: 8
title: "Digivice 2D telemetry card, pixel sprite, Home mode switcher, and tactile UI"
status: done
state: done
after:
  - 7
covers:
  - REQ-15
okrs:
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Story 8: Digivice 2D telemetry card, pixel sprite, Home mode switcher, and tactile UI

## Goal

Introduce a refined 2D Digivice-inspired telemetry aesthetic (handheld LCD bezel, status LED, crisp-pixel SVG sprite, 2-mode Home switcher, and tactile stepped controls) while keeping the Executive Engineering slate-teal readability intact.

## Acceptance Criteria

- `ProfileCardComponent` renders `.lcd-bar` (`KN-LINK // READY`), `.status-led`, and `.pixel-sprite` (`shape-rendering="crispEdges"`).
- `HomeComponent` switches between `01 · ABOUT ME` (3 cards) and `02 · HOW I WORK` (4 cards) and renders `.latest-note-bar`.
- Filter/topic/tag chips and `SYSTEM FLOW` nodes use tactile stepped borders and active LED dot indicators.

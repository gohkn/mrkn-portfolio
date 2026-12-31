---
type: story
epic: epic-portfolio-ux-upgrade
id: 17
title: "Digivice telemetry strip, 2 new Technical Notes with tag filter, and Web App Manifest"
status: done
state: done
after:
  - 16
covers:
  - REQ-26
  - REQ-27
okrs:
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Story 17: Digivice Telemetry Strip, Notes Tag Filter & Web App Manifest

## Acceptance Criteria

- `ProfileCardComponent` renders a mode-adaptive `.lcd-telemetry` readout inside the LCD card.
- `TECHNICAL_NOTES` includes 5 notes, `/notes` supports clickable tag filtering (`selectTag`, `clearTag`), and `public/sitemap.xml` lists all `/notes/:id` URLs.
- `public/manifest.webmanifest` is linked from `src/index.html` and verified by Cypress E2E.

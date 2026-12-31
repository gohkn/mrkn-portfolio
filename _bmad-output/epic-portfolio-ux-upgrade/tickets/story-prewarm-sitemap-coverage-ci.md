---
type: story
epic: epic-portfolio-ux-upgrade
id: 16
title: "Sprite pre-warming, note sitemap, branch coverage, Node 24 Actions, and Lighthouse CI"
status: done
state: done
after:
  - 15
covers:
  - REQ-24
  - REQ-25
okrs:
  - OKR-1
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Story 16: Sprite Pre-Warming, Note Sitemap, Coverage & CI Hardening

## Acceptance Criteria

- `ProfileCardComponent` pre-warms secondary Digivice sprites after initial render (`afterNextRender`).
- `public/sitemap.xml` includes all `/notes/:id` permalinks.
- Unit tests cover additional branches in `ProjectsComponent`, `NotesComponent`, `CommandPaletteComponent`, and `SeoService`.
- `.github/workflows/ci.yml` and `deploy.yml` use Node 24-native action majors and enforce Lighthouse CI thresholds.

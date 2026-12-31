---
type: story
epic: epic-portfolio-ux-upgrade
id: 6
title: "Role scope, architecture flows, KN monogram, Engineering Principles, and Technical Notes"
status: done
state: done
after:
  - 5
covers:
  - REQ-11
  - REQ-12
okrs:
  - OKR-1
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Story 6: Role scope, architecture flows, KN monogram, Engineering Principles, and Technical Notes

## Goal

Promote `Khai Ning (Mr KN)` with clearer ownership signals, visual system architecture flows on `/projects`, a personal `KN` monogram and `▸ HOW I WORK` engineering principles on Home, and a `/notes` route featuring grounded technical write-ups.

## Acceptance Criteria

- Every project on `/projects` shows `roleScope` and renders its `architectureFlow` pipeline when expanded.
- `ProfileCardComponent` displays the `KN` monogram badge.
- Home renders `▸ HOW I WORK` with 4 `ENGINEERING_PRINCIPLES` cards.
- `/notes` renders `TECHNICAL_NOTES` with expandable takeaways and is linked in `HeaderComponent` and `public/sitemap.xml`.

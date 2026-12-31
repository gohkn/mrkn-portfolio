---
type: result
epic: epic-portfolio-ux-upgrade
story: 18
title: "Project deep-linking, clickable architecture flow layers, offline Service Worker, and 404"
status: done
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

# Result Receipt — Story 18

## Summary of Changes

- Added `?project=<id>` deep-linking, `copyProjectLink()`, and clickable `.flow-node` `flowDetails` across all 5 projects.
- Installed `@angular/service-worker` (`ngsw-config.json`, `app.config.ts`, `angular.json`) for offline PWA caching.
- Added branded `NotFoundComponent` (`path: '**'`) and unit/E2E tests.

## Requirement & OKR Traceability

| ID | Status | Evidence |
| --- | --- | --- |
| REQ-28 | Satisfied | `projects.data.ts`, `projects.component.*`, `era.model.ts` |
| REQ-29 | Satisfied | `ngsw-config.json`, `app.config.ts`, `angular.json`, `not-found.component.ts`, `app.routes.ts` |
| OKR-1 | Satisfied | `lint`, `test:ci`, `e2e`, `audit`, `bmad:check` |
| OKR-2 | Satisfied | Deep-link sharing, interactive flows, offline PWA, 404 UX |
| INV-1 | Preserved | Zero `any`, zero unsafe DOM APIs, 0 CVEs |
| INV-2 | Preserved | Grounded portfolio data only |

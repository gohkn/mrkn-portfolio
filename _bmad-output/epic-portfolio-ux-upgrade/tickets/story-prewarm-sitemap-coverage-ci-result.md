---
type: result
epic: epic-portfolio-ux-upgrade
story: 16
title: "Sprite pre-warming, note sitemap, branch coverage, Node 24 Actions, and Lighthouse CI"
status: done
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

# Result Receipt — Story 16

## Summary of Changes

- Added `afterNextRender` sprite pre-warming in `ProfileCardComponent` and `/notes/:id` permalinks in `public/sitemap.xml`.
- Expanded Karma specs in `projects.component.spec.ts`, `notes.component.spec.ts`, `command-palette.component.spec.ts`, and `seo.service.spec.ts`.
- Upgraded GitHub Actions in `ci.yml` & `deploy.yml` and added a Lighthouse CI audit gate (`performance >= 80`, `accessibility/best-practices/seo >= 90`).

## Requirement & OKR Traceability

| ID | Status | Evidence |
| --- | --- | --- |
| REQ-24 | Satisfied | `profile-card.component.ts`, `public/sitemap.xml` |
| REQ-25 | Satisfied | `*.spec.ts`, `.github/workflows/ci.yml`, `.github/workflows/deploy.yml` |
| OKR-1 | Satisfied | `npm run lint`, `test:ci`, `audit`, `bmad:check`, CI Lighthouse gate |
| OKR-2 | Satisfied | Instant sprite switching + GitHub Pages deploy |
| INV-1 | Preserved | Strict TypeScript, CSP, and ESLint gates pass |
| INV-2 | Preserved | Grounded portfolio data only |

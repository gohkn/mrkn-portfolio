---
type: story
epic: epic-portfolio-ux-upgrade
id: 7
title: "Tech-tag filter, artifact previews, note permalinks, recruiter quick-share, and CI/CD gates"
status: done
state: done
after:
  - 6
covers:
  - REQ-13
  - REQ-14
okrs:
  - OKR-1
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Story 7: Tech-tag filter, artifact previews, note permalinks, recruiter quick-share, and CI/CD gates

## Goal

Improve recruiter conversion and CI/CD rigor by adding clickable tech-tag filtering and artifact previews on `/projects`, `/notes/:id` permalinks and mobile footer discovery, `Save vCard (.vcf)` and `Copy Hiring Pitch` on `/contact`, and stronger CI/CD runtime/traceability gates.

## Acceptance Criteria

- Clicking any tech tag on `/projects` filters matching projects, and tooling/side-build projects render `artifactPreview`.
- `/notes/:id` expands the matching note, and the footer exposes `Notes` for mobile navigation.
- `/contact` provides `khai-ning.vcf` download and `Copy Hiring Pitch`.
- `.github/workflows/ci.yml`, `deploy.yml`, and `update-deps.yml` enforce concurrency, `build:gh`, BMAD `tickets.py trace`, Docker Nginx runtime CSP/404 smoke test, and deploy lint/test gates.

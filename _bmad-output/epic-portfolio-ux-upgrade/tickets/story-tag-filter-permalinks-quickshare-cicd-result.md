---
type: result
epic: epic-portfolio-ux-upgrade
story: 7
title: "Tech-tag filter, artifact previews, note permalinks, recruiter quick-share, and CI/CD gates"
status: built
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

# Result Receipt — Story 7

## Summary of Changes

- **Projects UX**: Added clickable tech-tag filtering (`selectedTag`, `selectTag()`, `clearTag()`) and `artifactPreview` snippets on `bursa-stock-screener` and `angular-sonarqube-skill`.
- **Notes & Contact**: Added `/notes/:id` permalink route, footer `Notes` link for mobile discovery, `public/khai-ning.vcf`, and `copyPitch()` on `/contact`.
- **CI/CD Hardening**: Added branch concurrency, `build:gh` check, BMAD `tickets.py trace` gate, and Docker Nginx runtime CSP/404 smoke test to `ci.yml`; added lint + `test:ci` gate to `deploy.yml`; added concurrency + `--ignore-scripts` to `update-deps.yml`.

## Requirement & OKR Traceability

| ID | Status | Evidence |
| --- | --- | --- |
| REQ-13 | Satisfied | `projects.component.*`, `notes.component.*`, `app.routes.ts`, `app.component.ts`, `contact.component.*`, `public/khai-ning.vcf` |
| REQ-14 | Satisfied | `.github/workflows/ci.yml`, `.github/workflows/deploy.yml`, `.github/workflows/update-deps.yml` |
| OKR-1 | Satisfied | `npm run lint`, `npm run format:check`, `npm run test:ci`, `npm run build:gh`, `npm run build:docker`, `npm run audit`, `tickets.py trace` |
| OKR-2 | Satisfied | Karma component specs + live CI/Docker/Pages verification |
| INV-1 | Preserved | Zero `any`, zero `bypassSecurityTrustHtml`, zero inline `<script>` |
| INV-2 | Preserved | Grounded data only |

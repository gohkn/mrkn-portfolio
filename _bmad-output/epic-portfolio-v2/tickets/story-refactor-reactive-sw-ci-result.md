---
type: result
epic: epic-portfolio-v2
story: 1
title: "Shared Clipboard & SwUpdate services, Nginx SW cache fix, reactive params, SCSS/doc cleanup, and Node 24 Actions"
status: done
covers:
  - REQ-01
  - REQ-02
okrs:
  - OKR-1
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Result Receipt — Story 1 (`epic-portfolio-v2`)

## Summary of Changes

- Created `ClipboardService` (`clipboard.service.ts`) and `SwUpdateService` (`sw-update.service.ts`) wired into `app.config.ts`.
- Added explicit `no-cache` Nginx location for `ngsw-worker.js`, `ngsw.json`, and `manifest.webmanifest` with CI smoke verification.
- Made `ProjectsComponent` `queryParamMap` and `NotesComponent` `paramMap` reactive across same-route navigations.
- Extracted shared tag/filter/CTA utilities into `src/styles.scss`, deduplicated reduced-motion and header media queries, moved `SITE_POSTURE` into `site-config.data.ts`, aligned `ThemeService` / `manifest.webmanifest` / `package.json` / `CONTRIBUTING.md`, and upgraded Docker (`setup-buildx-action@v4`, `build-push-action@v7`) and SonarQube (`sonarqube-scan-action@v9`) CI actions.

## Requirement & OKR Traceability

| ID | Status | Evidence |
| --- | --- | --- |
| REQ-01 | Satisfied | `clipboard.service.ts`, `sw-update.service.ts`, `nginx/default.conf`, `.github/workflows/ci.yml` |
| REQ-02 | Satisfied | `projects.component.ts`, `notes.component.ts`, `styles.scss`, `capabilities.component.*`, `package.json` |
| OKR-1 | Satisfied | Cleaner maintainability, higher branch coverage, Node 24 actions |
| OKR-2 | Satisfied | Seamless reactive deep-link UX and PWA update prompt |
| INV-1 | Preserved | Zero `any`, zero unsafe DOM APIs, synchronized strict CSP |
| INV-2 | Preserved | Grounded portfolio data only |

---
type: story
epic: epic-portfolio-v2
id: 1
title: "Shared Clipboard & SwUpdate services, Nginx SW cache fix, reactive params, SCSS/doc cleanup, and Node 24 Actions"
status: done
state: done
after: []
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

# Story 1: Shared Services, Nginx PWA Caching, Reactive Routes & Hygiene

## Acceptance Criteria

- `ClipboardService` centralizes clipboard copy with fallback snackbar handling across `ContactComponent`, `ResumeComponent`, `ProjectsComponent`, `NotesComponent`, `HomeComponent`, and `CommandPaletteComponent`.
- `SwUpdateService` initializes via `provideAppInitializer` and prompts a `Reload` snackbar on `VERSION_READY`.
- `nginx/default.conf` serves `ngsw-worker.js`, `ngsw.json`, and `manifest.webmanifest` with `no-cache` headers and CI verifies `no-cache` on `/ngsw-worker.js`.
- `ProjectsComponent` and `NotesComponent` subscribe reactively to `queryParamMap` and `paramMap` so repeated deep-links reset conflicting filters and scroll smoothly.
- Shared SCSS utilities move into `src/styles.scss`, component `.scss` files fit comfortably under 4 KB, and `SITE_POSTURE`, `ThemeService` `theme-color`, `package.json`, `CONTRIBUTING.md`, and Node 24 CI actions are updated.

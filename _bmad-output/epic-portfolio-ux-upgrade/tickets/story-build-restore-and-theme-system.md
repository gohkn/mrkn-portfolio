---
id: 1
status: done
state: done
type: story
title: "Restore Angular build and add light/dark theme system"
parent: epic-portfolio-ux-upgrade
covers:
  - REQ-01
  - REQ-02
okrs:
  - OKR-1
invariants:
  - INV-1
context:
  - DESIGN.md
  - angular.json
  - src/styles.scss
after: []
refined: true
hitl: false
risk: low
---

# Restore Angular build and add light/dark theme system

## Description

Restore the truncated `angular.json` configuration, disable offline-breaking font inlining, add CI lint/build checks, define `DESIGN.md`, and implement a signal-based `ThemeService` initialized via `provideAppInitializer` without inline scripts.

## Requirements

- **REQ-01 — Workspace build restoration:** WHEN `npm run lint` or `npm run build` executes, `angular.json` shall resolve valid `@angular-eslint/builder:lint` targets and disable build-time font inlining so offline/proxied builds succeed.
- **REQ-02 (OKR-1) — CSP-safe Light/Dark theme:** WHEN a user toggles the theme control or loads the app with a stored/system preference, `ThemeService` shall update `data-theme` and Material 3 `color-scheme` tokens without inline scripts.

## Invariants & Boundaries

- Binding invariants: `INV-1` (Strict CSP & XSS safety)
- Must not change: Existing Karma coverage outputs (`lcov.info` and `sonar-report.xml`).

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| REQ-01 | Run `npm run lint && npm run build` | Exit 0 with lint clean and dist bundle written | Automated CLI run |
| REQ-02 | Toggle theme in `ThemeService` / `HeaderComponent` | `data-theme` and `colorScheme` switch light/dark cleanly | Karma `ThemeService` & `HeaderComponent` specs |

Verify: Run `npm run lint && npm run test:ci && npm run build`.

## References

- parent — `_bmad-output/epic-portfolio-ux-upgrade/epic-portfolio-ux-upgrade.md`
- design — `DESIGN.md`

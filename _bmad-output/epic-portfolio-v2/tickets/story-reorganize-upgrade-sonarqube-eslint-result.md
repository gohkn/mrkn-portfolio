---
type: result
epic: epic-portfolio-v2
story: 3
title: "Reorganize shared modules, fix SonarQube Karma path, tighten ESLint, and upgrade compatible packages"
status: done
covers:
  - REQ-04
okrs:
  - OKR-1
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Result Receipt — Story 3 (`epic-portfolio-v2`)

## Summary of Changes

- Reorganized shared modules: moved `IconComponent` to `shared/components/icon/`, extracted `TagFilterBannerComponent`, `ScoringSandboxComponent`, pure `command-palette.catalog.ts` helpers, `createTimedFlag` helper, and `SITE_META.canonicalOrigin`.
- Fixed Karma SonarQube report generation (`outputDir` in `karma.conf.js`), resolved `NG0956` tracking warning, enforced strict Angular 22 `OnPush`/standalone/template ESLint rules, fixed 5 duplicate `class` bindings across templates, compacted `home.component.scss` below 4 KB, and added ARIA combobox/tabpanel semantics plus `data-integrity.spec.ts`.
- Upgraded compatible packages (`@angular/material`/`cdk` `22.3.6`, `@angular-eslint/*` `22.9.1`, `jasmine-core` `5.13.0`, `karma-jasmine-html-reporter` `2.3.0`, `karma-sonarqube-unit-reporter` `1.0.0`, `eslint` `10.17.0`, `prettier` `3.10.3`) with 0 npm audit CVEs.

## Requirement & OKR Traceability

| ID | Status | Evidence |
| --- | --- | --- |
| REQ-04 | Satisfied | Reorganized components/utils, upgraded `package.json`, `karma.conf.js`, `eslint.config.js`, `data-integrity.spec.ts` |
| OKR-1 | Satisfied | 81/81 specs, 94.77% stmts / 91.75% branches, regenerated `sonar-report.xml`, 0 CVEs |
| OKR-2 | Satisfied | ARIA listbox/tabpanel upgrades, all SCSS < 4 KB, verified Cypress desktop/mobile E2E |
| INV-1 | Preserved | Strict CSP & zero unsafe APIs enforced by tightened ESLint |
| INV-2 | Preserved | Verified programmatically by `data-integrity.spec.ts` |

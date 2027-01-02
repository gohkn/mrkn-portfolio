---
type: story
epic: epic-portfolio-v2
id: 3
title: "Reorganize shared modules, fix SonarQube Karma path, tighten ESLint, and upgrade compatible packages"
status: done
state: done
after:
  - 2
covers:
  - REQ-04
okrs:
  - OKR-1
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Story 3: Code Reorganization, Package Upgrades & Quality Gate Hardening

## Acceptance Criteria

- Move `IconComponent` out of `era-card/` into `src/app/shared/components/icon/`.
- Extract reusable `<app-tag-filter-banner>`, `ScoringSandboxComponent`, pure `command-palette.catalog.ts`, `createTimedFlag()`, and single-source `SITE_META.canonicalOrigin`.
- Keep all component `.scss` source files under 4 KB, remove duplicate `.pill-tag` styles in `era-card.component.scss`, eliminate `NG0956` (`track $index` on `role.stack`), and eliminate duplicate `class` bindings flagged by `@angular-eslint/template/no-duplicate-attributes`.
- Upgrade `@angular/material`/`cdk` (`22.3.6`), `@angular-eslint/*` (`22.9.1`), `jasmine-core` (`5.13.0`), `karma-jasmine-html-reporter` (`2.3.0`), `karma-sonarqube-unit-reporter` (`1.0.0`), `eslint` (`10.17.0`), and `prettier` (`3.10.3`) with zero CVEs.
- Configure `sonarQubeUnitReporter.outputDir` in `karma.conf.js` so `coverage/mr-kn-portfolio/sonar-report.xml` persists on `npm run test:ci`, add strict Angular 22 rules in `eslint.config.js`, and add `data-integrity.spec.ts`.

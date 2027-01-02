---
type: epic
title: "Portfolio Architecture Refinement, Role-Fit Brief & PWA Update UX"
okrs:
  - OKR-1
  - OKR-2
invariants:
  - INV-1
  - INV-2
sources:
  - CONTRIBUTING.md
  - AGENTS.md
companions:
  - DESIGN.md
status: done
refined: true
risk: low
---

# Portfolio Architecture Refinement, Role-Fit Brief & PWA Update UX

## Description

Eliminate duplicated UI styles and clipboard handling across routes, make project and technical-note deep-links reactive across same-route navigations, fix Nginx Service Worker caching and add proactive `SwUpdateService` update notifications, align metadata and Node 24 GitHub Actions, deliver a grounded Role-Fit Brief switcher on Home plus Case Study search and expanded Mini-CLI in the Command Palette, and reorganize shared modules while upgrading compatible Angular 22 / Karma / ESLint / Jasmine dependencies and fixing Karma SonarQube reporting.

## Outcome

Recruiters and engineers can switch between tailored Role-Fit briefs on `/` and search individual Case Studies directly via `⌘K` / Mini-CLI, while returning PWA visitors receive non-blocking update prompts and maintainers operate cleanly under the 4 KB component SCSS ceiling with centralized shared components (`icon/`, `tag-filter-banner/`, `scoring-sandbox/`), `timed-flag`, strict ESLint rules, regenerated SonarQube XML reports, and verified CI gates.

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-1 | Code maintainability, SW correctness, CI runtime parity & test depth | Clipboard/SCSS duplicated; snapshot-only route params; Nginx cached `ngsw-worker.js` for 1y; Docker/SonarQube on Node 20 actions; `sonar-report.xml` orphaned in ephemeral `basePath` | `ClipboardService` & `SwUpdateService` shared; Nginx `no-cache` on SW; all actions on Node 24 | Component SCSS all < 4 KB; shared `icon/`, `tag-filter-banner/`, `scoring-sandbox/`, `timed-flag`; `sonar-report.xml` restored; dependencies upgraded | >90% statement/branch coverage across 81 specs + strict ESLint + passing E2E & `bmad:check` | `npm run lint && npm run format:check && npm run test:ci && npm run build:gh && npm run build:docker && npm run audit && npm run bmad:check` | 1, 2, 3 |
| OKR-2 | Recruiter Role-Fit UX & deep-link discoverability | 2 Home switcher tabs; `⌘K` only jumps to routes/notes; Mini-CLI lacks `projects`/`notes`/`email`/`theme` | `03 · ROLE FIT` tab + `CASE STUDIES` indexed in `⌘K` | Tailored brief copy + ARIA listbox/tabpanel + focus restore + scroll-into-view + `/notes` `Copy link` & `@empty` state | Verified E2E journeys across desktop & mobile light/dark themes | Cypress E2E (`cypress/e2e/portfolio.cy.ts`) & Karma component specs | 1, 2, 3 |

## Invariants

- **INV-1 — Strict CSP & XSS safety:** Zero `any`, `bypassSecurityTrustHtml`, `[innerHTML]`, or inline `<script>` elements; `src/index.html` and `nginx/security-headers.conf` CSP remain synchronized.
- **INV-2 — Grounded portfolio content:** All copy originates from `src/app/core/data/*.data.ts` (`Khai Ning (Mr KN)`, `kn.code.dev@gmail.com`) with zero personal location details and zero fabricated claims.

## Requirements

- **REQ-01 (OKR-1) — Shared Clipboard & PWA Update UX:** WHEN copying text anywhere in the portfolio or visiting with a newer Service Worker cached, `ClipboardService` shall provide guarded clipboard writes with fallback `MatSnackBar` feedback, `SwUpdateService` shall surface `VERSION_READY` reload prompts, and `nginx/default.conf` shall serve `ngsw-worker.js`, `ngsw.json`, and `manifest.webmanifest` with `no-cache`.
- **REQ-02 (OKR-1, OKR-2) — Reactive deep-links, style consolidation & CI/doc hygiene:** WHEN navigating across `/projects?project=<id>` or `/notes/:id` (even within the active route), `ProjectsComponent` and `NotesComponent` shall reactively clear conflicting filters, expand, and scroll cleanly; shared SCSS rules shall live in `src/styles.scss`; `SITE_POSTURE`, `ThemeService` `theme-color`, `package.json`, `CONTRIBUTING.md`, and Node 24 CI actions (`setup-buildx@v4`, `build-push@v7`, `sonarqube-scan@v9`) shall stay synchronized.
- **REQ-03 (OKR-2) — Role-Fit Brief Switcher, Case Study Search & Expanded Mini-CLI:** WHEN using Home `03 · ROLE FIT` or `⌘K`, visitors can filter grounded role lenses (`Fintech & Banking`, `Senior Frontend`, `Platform & Cloud Ops`), copy a tailored brief, search/jump directly to any Case Study via `⌘K` with active-item scroll and focus restoration, run `> projects`, `> notes`, `> email`, or `> theme` in Mini-CLI, and copy or reset filters cleanly on `/notes`.
- **REQ-04 (OKR-1, OKR-2) — Code Reorganization, Compatible Version Upgrades & Quality Gates:** Shared UI (`IconComponent` under `shared/components/icon/`, `TagFilterBannerComponent`), subcomponents (`ScoringSandboxComponent`), pure CLI/catalog modules (`command-palette.catalog.ts`), `createTimedFlag`, and single-source `SITE_META.canonicalOrigin` shall cleanly separate concerns under 4 KB per component stylesheet; `@angular/material`/`cdk` (`22.3.6`), `@angular-eslint/*` (`22.9.1`), `eslint` (`10.17.0`), `prettier` (`3.10.3`), `jasmine-core` (`5.13.0`), `karma-jasmine-html-reporter` (`2.3.0`), and `karma-sonarqube-unit-reporter` (`1.0.0`) shall upgrade cleanly with `outputDir` persistence in `karma.conf.js`, `NG0956` warning resolution, strict ESLint Angular 22 rules, and `data-integrity.spec.ts`.

## Story Coverage Matrix

| Story | Chunky Vertical Slice | Requirements Covered | Binding Invariants | OKRs Moved |
| --- | --- | --- | --- | --- |
| **1** | `ClipboardService`, `SwUpdateService`, Nginx SW cache fix, reactive params, SCSS/doc cleanup & Node 24 Actions | REQ-01, REQ-02 | INV-1, INV-2 | OKR-1, OKR-2 |
| **2** | Home `03 · ROLE FIT` tab, `⌘K` Case Study search & focus polish, expanded Mini-CLI, Notes actions & expanded specs/E2E | REQ-03 | INV-1, INV-2 | OKR-1, OKR-2 |
| **3** | Code reorganization (`icon/`, `tag-filter-banner/`, `scoring-sandbox/`, `command-palette.catalog`, `timed-flag`), Angular/ESLint/Karma upgrades, Sonar XML fix & `data-integrity.spec.ts` | REQ-04 | INV-1, INV-2 | OKR-1, OKR-2 |

## Done when

- `npm run lint`, `npm run format:check`, `npm run test:ci`, `npm run build:gh`, `npm run build:docker`, `npm run e2e`, `npm run audit`, and `npm run bmad:check` all pass cleanly.
- CI (`ci.yml`) and GitHub Pages (`deploy.yml`) workflows succeed on `main`.

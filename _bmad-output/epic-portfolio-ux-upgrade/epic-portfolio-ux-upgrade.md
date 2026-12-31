---
type: epic
title: "Portfolio Build Restoration, UI/UX Upgrade & BMAD Onboarding"
okrs:
  - OKR-1
  - OKR-2
invariants:
  - INV-1
  - INV-2
sources:
  - README.md
  - SETUP.md
companions:
  - DESIGN.md
status: in-progress
refined: true
risk: low
---

# Portfolio Build Restoration, UI/UX Upgrade & BMAD Onboarding

## Description

Restore the broken Angular CLI workspace configuration, upgrade the portfolio to a professional Executive Engineering UI/UX with `Khai Ning (Mr KN)` (`kn.code.dev@gmail.com`) branding, eliminate security vulnerabilities across npm dependencies, Nginx/Docker runtime, CI/CD workflows, and client input handling, and establish a full BMAD v7.3.0 engineering setup in the repository.

## Outcome

Visitors experience an accessible, light/dark-themed Executive Engineering portfolio with structured desktop navigation, labeled mobile bottom dock, Engineering Profile matrix, filterable project showcase, printable CV, and sanitized direct contact workflows, while maintainers operate with zero npm vulnerabilities, hardened CI/Docker/Nginx configs, and traceable BMAD v7.3.0 specs.

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-1 | Build, lint, test, and security posture | `ng lint`/`ng build` failing; 35+ dev/prod npm CVEs; unpinned CI actions | Lint, format, build, tests pass; prod CVEs = 0 | Zero prod and dev npm CVEs; hardened Nginx/Docker/CI; `ChromeHeadlessCI` passes | Full Angular 22 + `@angular/build` CI parity, 0 npm CVEs, verified live dark/light UI | `npm run lint && npm run format:check && npm run test:ci && npm run build && npm run audit` | 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 |
| OKR-2 | Navigation & Executive UI/UX completeness | 4 routes, `#` dead links, `?` contact icon, chibi artwork, pastel contact swatches | All 6 routes semantic (`<h1>`), dead links fixed | Executive slate-teal hierarchy + `ProfileCardComponent` + filterable `/projects` + printable `/resume` | Verified desktop/mobile light & dark live browser rendering across all routes | Live route smoke checks and Karma component specs | 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 |

## Invariants

- **INV-1 — Strict CSP & XSS safety:** The application shall never introduce `any`, `bypassSecurityTrustHtml`, `[innerHTML]`, or inline `<script>` elements, keeping `src/index.html` and `nginx/security-headers.conf` CSP synchronized.
- **INV-2 — Grounded portfolio content:** All portfolio timeline, capability, certification, and project copy shall originate from `src/app/core/data/*.data.ts` with `Khai Ning (Mr KN)` (`kn.code.dev@gmail.com`) and `github.com/gohkn` without fabricated claims.

## Requirements

- **REQ-01 — Workspace build restoration:** WHEN `npm run lint` or `npm run build` executes, `angular.json` shall resolve valid `@angular-eslint/builder:lint` targets and disable build-time font inlining so offline/proxied builds succeed.
- **REQ-02 (OKR-1) — CSP-safe Light/Dark theme:** WHEN a user toggles the theme control or loads the app with a stored/system preference, `ThemeService` shall update `data-theme` and Material 3 `color-scheme` tokens without inline scripts.
- **REQ-03 — Semantic navigation & routes:** WHEN a visitor navigates the portfolio, `AppComponent`, `HeaderComponent`, and `BottomNavComponent` shall expose accessible `<h1>` landmarks, a mail icon for Contact, desktop top links, a labeled mobile bottom bar, `/projects`, and `/resume`.
- **REQ-04 (OKR-2) — Domain filtering & printable CV:** WHEN a visitor selects a filter chip on `/projects`, `/story`, or `/capabilities`, or clicks Print on `/resume`, the UI shall filter cards reactively via Angular signals or invoke print-formatted output.
- **REQ-05 — Direct Contact card UX:** WHEN a visitor selects an inquiry topic, copies `kn.code.dev@gmail.com`, or prepares a note on `/contact`, the clean note card shall validate lengths, strip CR/LF characters from `mailto:` headers, copy to clipboard, and build an encoded `mailto:` link.
- **REQ-06 (OKR-1) — BMAD v7.3.0 onboarding:** WHEN BMAD scripts run in this repository, `.agents/skills/`, `_bmad/config.toml`, `DESIGN.md`, `AGENTS.md`, and `_bmad-output/` shall validate cleanly via `setup.py --status` and `tickets.py trace`.
- **REQ-07 (OKR-2) — Executive Engineering redesign & branding:** WHEN the site loads across desktop and mobile, hero visuals shall use `ProfileCardComponent` (removing obsolete chibi illustrations), crisp slate-teal surfaces (`#F8FAFC`/`#0B0F17`), and consistent `Khai Ning (Mr KN)` / `kn.code.dev@gmail.com` branding with high dark/light contrast.
- **REQ-08 (OKR-1) — Full-stack security hardening:** WHEN dependencies, Nginx config, Dockerfile, and GitHub Actions run, `npm audit` shall report 0 vulnerabilities (via Angular 22 + `@angular/build` + `angular-cli-ghpages` 3.1.2), Nginx shall enforce `security-headers.conf` across nested blocks and real 404 probe rejection, CI workflows shall pin third-party SHAs (`trivy-action`), enforce `--ignore-scripts`, and apply least-privilege job permissions.
- **REQ-09 (OKR-2) — Professional introduction, credentials side card & case studies:** WHEN a visitor lands on `/` or `/projects`, the site shall present a location-free professional introduction (`ABOUT_HIGHLIGHTS`, `Contact Me` hero CTA, `ProfileCardComponent` with 5 Credly certification links) and structured Problem/Approach/Outcome case studies on `/projects`.
- **REQ-10 (OKR-1, OKR-2) — Downloadable PDF resume & SEO sharing metadata:** WHEN a visitor downloads the resume from `/resume` or shares the site URL, `public/khai-ning-resume.pdf`, Open Graph / Twitter metadata (`public/og-card.png`), `public/sitemap.xml`, and `public/robots.txt` shall be served without violating CSP or inline-script invariants.
- **REQ-11 (OKR-2) — Role scope, architecture flows, KN monogram & Engineering Principles:** WHEN a visitor inspects `/projects` or `/`, each project shall display `roleScope` and a CSP-safe `architectureFlow` system diagram, `ProfileCardComponent` shall display the `KN` monogram badge, and Home shall render `ENGINEERING_PRINCIPLES` (`▸ HOW I WORK`).
- **REQ-12 (OKR-1, OKR-2) — Technical Notes (`/notes`):** WHEN a visitor navigates to `/notes`, `NotesComponent` shall render grounded engineering notes (`TECHNICAL_NOTES`) with expandable key takeaways and full route/sitemap/test coverage.
- **REQ-13 (OKR-2) — Interactive tag filtering, artifact previews, note permalinks & recruiter quick-share:** WHEN a visitor clicks a tech tag on `/projects`, opens a `/notes/:id` permalink (or footer `Notes` link on mobile), or uses `Save vCard (.vcf)` / `Copy Hiring Pitch` on `/contact`, the UI shall filter reactively, expand the linked note, or provide ready-to-share contact artifacts.
- **REQ-14 (OKR-1) — CI/CD workflow hardening & runtime gates:** WHEN GitHub Actions run, `ci.yml` shall enforce branch concurrency cancellation, `build:gh` validation, BMAD `tickets.py trace` verification, and an Nginx Docker runtime CSP/404 smoke test, while `deploy.yml` verifies `lint` and `test:ci` before publishing.
- **REQ-15 (OKR-2) — Digivice 2D Telemetry & Tactile UI:** WHEN a visitor views `/` or interacts with filters/chips, `ProfileCardComponent` shall present an understated 2D handheld telemetry bezel (`KN-LINK // READY`, status LED, crisp-pixel SVG sprite), Home shall condense About/Principles into a 2-tab mode switcher (`01 · ABOUT ME` / `02 · HOW I WORK`) with a Latest Note bar, and chips/flow nodes shall use tactile stepped borders.
- **REQ-16 (OKR-1, OKR-2) — Command Palette (`⌘K`/`Ctrl+K`), Key Trade-Offs & Interactive Scoring Sandbox:** WHEN a visitor presses `Ctrl+K`/`⌘K` or clicks `⌘K` in the header, `CommandPaletteComponent` shall filter routes, notes, and quick actions; expanded `/projects` cards shall include `KEY TRADE-OFF` and a live Signals-powered multi-factor scoring sandbox on `bursa-stock-screener`.
- **REQ-17 (OKR-2) — UI/UX & Accessibility Polish:** WHEN visitors navigate with keyboard in `CommandPaletteComponent` (`ArrowUp`/`ArrowDown`/`Enter`), combine incompatible filters on `/projects` (`@empty` reset), view the header on tablets (`861px–1060px`), or enable `prefers-reduced-motion`, the UI shall remain responsive, layered (`z-index: 200`), and accessible.
- **REQ-18 (OKR-1, OKR-2) — Cypress E2E Pipeline:** WHEN `npm run e2e` or the CI `e2e` job runs against the production bundle, Cypress shall verify Home, Command Palette, Projects filtering & sandbox, Theme persistence, Contact/PDF/vCard assets, and zero horizontal overflow at `1280x800` and `390x844`.
- **REQ-19 (OKR-1, OKR-2) — Above-the-fold Hero Fit, Command Palette Toast & Engineering Posture Card:** WHEN visitors land on `/` at laptop/mobile viewports, copy email via `⌘K`, or visit `/capabilities`, hero CTAs shall fit in a single row above the fold, `copy-email` shall trigger a `MatSnackBar` toast, and `/capabilities` shall display the verified `SITE ENGINEERING & SECURITY POSTURE` strip.
- **REQ-20 (OKR-2) — Custom 2D Pixel-Art Digital Character:** WHEN visitors view `ProfileCardComponent` on `/`, the LCD telemetry bezel shall render a custom 16-bit pixel-art portrait (`public/kn-character.png`) modeled on Khai Ning (Mr KN) with crisp pixelated rendering and accessible `alt` text.
- **REQ-21 (OKR-2) — Interactive Digivice Sprite States & Mini-CLI:** WHEN visitors click the Digivice telemetry bezel or pixel sprite in `ProfileCardComponent`, it shall cycle status readouts with a reduced-motion-safe hop animation; WHEN visitors type `>` or click `>_ CLI` in `CommandPaletteComponent`, it shall execute built-in terminal commands (`whoami`, `stack`, `certs`, `cv`, `contact`, `help`, `clear`).
- **REQ-22 (OKR-1, OKR-2) — Dynamic Per-Route SEO, Print Polish & A11y E2E Gate:** WHEN navigating across routes (including `/notes/:id`), `SeoService` shall update `<meta name="description">`, OpenGraph, Twitter, and canonical link tags; `/resume` shall format cleanly for A4 printing (`@page` + `break-inside: avoid`), and Cypress E2E shall assert `h1`, meta, and `img[alt]` integrity.
- **REQ-23 (OKR-2) — Mode-Specific Digivice 2D Character Sprites:** WHEN visitors click the Digivice telemetry bezel or character sprite in `ProfileCardComponent`, both the mode label and the 2D pixel-art sprite (`kn-character.png`, `kn-character-angular.png`, `kn-character-ops.png`, `kn-character-open.png`) shall switch in sync.
- **REQ-24 (OKR-2) — Sprite Pre-Warming & Note Permalink Sitemap:** `ProfileCardComponent` shall pre-warm secondary mode sprites after initial render (`afterNextRender`), and `public/sitemap.xml` shall include all `/notes/:id` permalinks.
- **REQ-25 (OKR-1) — Branch Coverage, Node 24 Actions & Lighthouse CI Gate:** Unit test branch coverage shall be expanded across `ProjectsComponent`, `NotesComponent`, `CommandPaletteComponent`, and `SeoService`; GitHub Actions shall use Node 24-native action majors (`checkout@v7`, `setup-node@v7`, `upload-artifact@v7`, `cache@v6`, `deploy-pages@v5`), and `ci.yml` shall enforce Lighthouse thresholds.
- **REQ-26 (OKR-2) — Digivice Telemetry Strip & Web App Manifest:** `ProfileCardComponent` shall display a mode-adaptive `.lcd-telemetry` readout inside the LCD bezel, and `public/manifest.webmanifest` shall enable installable PWA shortcut support using `kn-character.png`.
- **REQ-27 (OKR-2) — Expanded Technical Notes & Tag Filtering:** `TECHNICAL_NOTES` shall include 5 production engineering notes (adding Cypress+Lighthouse CI and .NET Core+Control-M resilience), `/notes` shall support clickable tag filtering, and `public/sitemap.xml` shall include all note permalinks.
- **REQ-28 (OKR-2) — Project Deep-Linking & Clickable Architecture Layers:** `/projects?project=<id>` shall auto-expand and scroll to that case study, each card shall provide a `Copy link` button, and clicking any `.flow-node` shall reveal layer-specific `flowDetails`.
- **REQ-29 (OKR-1, OKR-2) — Offline PWA Service Worker & Branded 404 Page:** `@angular/service-worker` (`ngsw-config.json`) shall cache app shell and static assets for offline use, and unknown routes shall render `NotFoundComponent` with quick navigation links.

## Story Coverage Matrix

| Story | Chunky Vertical Slice | Requirements Covered | Binding Invariants | OKRs Moved |
| --- | --- | --- | --- | --- |
| **1** | Build restoration, CI parity, `DESIGN.md`, and light/dark `ThemeService` | REQ-01, REQ-02 | INV-1 | OKR-1 |
| **2** | Navigation polish, `/projects` showcase, printable `/resume`, and semantic headings | REQ-03, REQ-04 | INV-1, INV-2 | OKR-2 |
| **3** | Interactive Contact workflow, `AGENTS.md`, and BMAD ticket tree | REQ-05, REQ-06 | INV-1, INV-2 | OKR-1, OKR-2 |
| **4** | Executive Engineering redesign, `ProfileCardComponent`, `kn.code.dev@gmail.com`, and full security hardening | REQ-07, REQ-08 | INV-1, INV-2 | OKR-1, OKR-2 |
| **5** | Location-free About Me intro, Credly side card, case studies, downloadable PDF resume, and SEO/OG sharing | REQ-09, REQ-10 | INV-1, INV-2 | OKR-1, OKR-2 |
| **6** | Role scope, system flow diagrams, `KN` monogram, Engineering Principles, and `/notes` | REQ-11, REQ-12 | INV-1, INV-2 | OKR-1, OKR-2 |
| **7** | Clickable tech-tag filter, artifact previews, `/notes/:id` permalinks, vCard/pitch quick-share, and CI/CD gates | REQ-13, REQ-14 | INV-1, INV-2 | OKR-1, OKR-2 |
| **8** | Digivice 2D telemetry bezel, crisp pixel sprite, 2-mode Home switcher, Latest Note bar, and tactile UI | REQ-15 | INV-1, INV-2 | OKR-2 |
| **9** | Command Palette (`⌘K`/`Ctrl+K`), `KEY TRADE-OFF` case-study rationale, and interactive Signals scoring sandbox | REQ-16 | INV-1, INV-2 | OKR-1, OKR-2 |
| **10** | Command Palette keyboard nav & `z-index`, `/projects` `@empty` reset, tablet header, LCD texture & reduced-motion | REQ-17 | INV-1, INV-2 | OKR-2 |
| **11** | Cypress E2E suite (`portfolio.cy.ts`), `npm run e2e`, and CI `e2e` job with failure screenshot artifacts | REQ-18 | INV-1, INV-2 | OKR-1, OKR-2 |
| **12** | Single-row hero above-the-fold fit, `⌘K` copy snackbar toast, and `/capabilities` Engineering Posture strip | REQ-19 | INV-1, INV-2 | OKR-1, OKR-2 |
| **13** | Custom 16-bit pixel-art digital character (`public/kn-character.png`) in `ProfileCardComponent` | REQ-20 | INV-1, INV-2 | OKR-2 |
| **14** | Interactive Digivice sprite states, Mini-CLI Easter egg, `SeoService` per-route metadata, A4 print & A11y gate | REQ-21, REQ-22 | INV-1, INV-2 | OKR-1, OKR-2 |
| **15** | Mode-specific 2D Digivice pixel-art sprites (`kn-character-*.png`) switching on click | REQ-23 | INV-1, INV-2 | OKR-2 |
| **16** | Sprite pre-warming, `/notes/:id` sitemap, expanded branch coverage, Node 24 Actions & Lighthouse CI gate | REQ-24, REQ-25 | INV-1, INV-2 | OKR-1, OKR-2 |
| **17** | Digivice telemetry strip, 2 new Technical Notes + tag filter, and `manifest.webmanifest` | REQ-26, REQ-27 | INV-1, INV-2 | OKR-2 |
| **18** | Project deep-linking (`?project=`), clickable flow layers, offline Service Worker, and branded 404 | REQ-28, REQ-29 | INV-1, INV-2 | OKR-1, OKR-2 |

## Done when

- `npm run lint`, `npm run format:check`, `npm run test:ci`, `npm run build`, `npm run build:gh`, and `npm run audit` pass cleanly with 0 vulnerabilities (`OKR-1`, `INV-1`).
- Every route (`/`, `/story`, `/projects`, `/capabilities`, `/resume`, `/contact`) renders cleanly in light and dark themes on desktop and mobile (`OKR-2`, `INV-2`).
- `uv run _bmad/method/scripts/tickets.py trace` reports `clean: true` (`OKR-1`).

## Boundaries

- Non-goal: Adding a backend server or external email SaaS secret; Contact stays static-friendly with clipboard copy and CR/LF-safe `mailto:` fallback.

## References

- [design — DESIGN.md, section Colors and Components]
- [context — AGENTS.md, section Running and verifying]

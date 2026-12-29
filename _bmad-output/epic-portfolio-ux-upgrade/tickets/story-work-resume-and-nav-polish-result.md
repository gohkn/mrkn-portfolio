---
title: "Add Selected Work, printable Resume, and navigation UX polish"
ticket: "2"
status: built
interactive: true
review: "medium"
baseline_revision: "8cb34c9d0a5c38360e57d4732b6ab8ce6e6546de"
---

## Verification & AC Proof

| ID | Implementation (file:line) | Executed Test / Command | Observed Result |
| --- | --- | --- | --- |
| REQ-03 | `src/app/shared/components/bottom-nav/bottom-nav.component.html:1`, `src/app/app.routes.ts:15` | `npm run test:ci` | Bottom nav renders 6 items including Work and mail Contact icon; `/projects` and `/resume` lazy-load. |
| REQ-04 | `src/app/features/projects/projects.component.ts:28`, `src/app/features/resume/resume.component.ts:28` | `npm run test:ci` | `ProjectsComponent`, `StoryComponent`, `CapabilitiesComponent`, and `ResumeComponent` specs pass. |
| INV-1 | `src/app/shared/components/era-card/icon.component.ts:15` | `npm run lint` | All new icons registered via typed `IconRegistryService`. |
| INV-2 | `src/app/core/data/projects.data.ts:3`, `src/app/core/data/site-config.data.ts:8` | Code review | All project and resume data grounded strictly in existing domain datasets and `gohkn` GitHub URL. |
| OKR-2 | `src/app/features/home/home.component.html:1`, `src/app/features/resume/resume.component.scss:170` | `npm run build` | Each route renders one `<h1>` and `/resume` provides dedicated `@media print` rules. |

## Review

- Level: medium — Verified responsive grid collapse, character frame integration in dark/light mode, and lazy chunk sizes.
- Verdict: Clean.

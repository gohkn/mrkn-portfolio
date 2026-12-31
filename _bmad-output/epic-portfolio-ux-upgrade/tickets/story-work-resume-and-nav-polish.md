---
id: 2
status: done
state: done
type: story
title: "Add Selected Work, printable Resume, and navigation UX polish"
parent: epic-portfolio-ux-upgrade
covers:
  - REQ-03
  - REQ-04
okrs:
  - OKR-2
invariants:
  - INV-1
  - INV-2
context:
  - DESIGN.md
  - src/app/app.routes.ts
  - src/app/core/data/projects.data.ts
after:
  - 1
refined: true
hitl: false
risk: low
---

# Add Selected Work, printable Resume, and navigation UX polish

## Description

Replace the confusing `?` Contact icon in the bottom dock with a mail icon, add labeled Work/Stack/Story/Home/Contact navigation, frame the hero character illustration cleanly across themes, and ship `/projects` and printable `/resume` routes while fixing broken `#` links.

## Requirements

- **REQ-03 — Semantic navigation & routes:** WHEN a visitor navigates the portfolio, `AppComponent`, `HeaderComponent`, and `BottomNavComponent` shall expose accessible `<h1>` landmarks, a mail icon for Contact, a `/projects` work showcase, and a printable `/resume` view replacing `#` links.
- **REQ-04 (OKR-2) — Domain filtering & printable CV:** WHEN a visitor selects a filter chip on `/projects`, `/story`, or `/capabilities`, or clicks Print on `/resume`, the UI shall filter cards reactively via Angular signals or invoke print-formatted output.

## Invariants & Boundaries

- Binding invariants: `INV-1` (Strict CSP & XSS safety), `INV-2` (Grounded portfolio content)
- Must not change: Existing route paths `/`, `/story`, `/capabilities`, `/contact`.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| REQ-03 | Render header, bottom nav, and route headings | Mail icon rendered for Contact; `/projects` and `/resume` routes lazy-load | Karma `BottomNavComponent` & route build |
| REQ-04 | Filter `/projects`, `/story`, `/capabilities`; invoke `printResume()` | Filtered card counts update and `window.print` executes | Karma `ProjectsComponent`, `StoryComponent`, `CapabilitiesComponent`, `ResumeComponent` specs |

Verify: Inspect all 6 routes in desktop/mobile viewports and verify filter chips and `/resume` print layout.

## References

- parent — `_bmad-output/epic-portfolio-ux-upgrade/epic-portfolio-ux-upgrade.md`
- design — `DESIGN.md`

---
type: story
epic: epic-portfolio-v2
id: 2
title: "Home Role-Fit brief switcher, Command Palette Case Study search, expanded Mini-CLI, and comprehensive tests"
status: done
state: done
after:
  - 1
covers:
  - REQ-03
okrs:
  - OKR-1
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Story 2: Role-Fit Brief, Command Palette Case-Study Search & Expanded Tests

## Acceptance Criteria

- Home mode switcher includes `03 · ROLE FIT` with selectable role lenses (`Fintech & Banking`, `Senior Frontend`, `Platform & Cloud Ops`), stack pills, Case Study + Technical Note deep-links, and `Copy Tailored Brief`.
- `CommandPaletteComponent` indexes all 5 `PROJECTS` under `CASE STUDIES` (`route: '/projects?project=<id>'`), scrolls keyboard-selected rows into view, restores prior focus on close, and adds `projects`, `notes`, `email`, and `theme` to Mini-CLI.
- `/notes` includes `Copy link` per card and an `@empty` reset state.
- Unit tests and Cypress E2E cover all new features, shortcuts, and edge branches.

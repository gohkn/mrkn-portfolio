---
type: story
epic: epic-portfolio-ux-upgrade
id: 10
title: "UI/UX & accessibility polish: Command Palette keyboard nav, empty state, tablet header, LCD texture"
status: done
state: done
after:
  - 9
covers:
  - REQ-17
okrs:
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Story 10: UI/UX & Accessibility Polish

## Acceptance Criteria

- `CommandPaletteComponent` supports `ArrowUp`/`ArrowDown`/`Enter`, auto-focuses input on open, and layers at `z-index: 200`.
- `/projects` renders `.empty-state` with `Reset filters` when domain + tag filters match zero items.
- Tablet header (`861px–1060px`) hides `.brand-sub` and tightens `.desktop-link` padding.
- `.lcd-screen` includes a subtle CSS dot-matrix texture and `styles.scss` respects `prefers-reduced-motion: reduce`.

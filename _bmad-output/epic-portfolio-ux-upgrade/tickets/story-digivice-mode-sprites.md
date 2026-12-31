---
type: story
epic: epic-portfolio-ux-upgrade
id: 15
title: "Mode-specific 2D Digivice pixel-art sprites switching on click"
status: done
state: done
after:
  - 14
covers:
  - REQ-23
okrs:
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Story 15: Mode-Specific 2D Digivice Pixel-Art Sprites

## Acceptance Criteria

- Generate 3 mode-specific 16-bit pixel-art sprites (`kn-character-angular.png`, `kn-character-ops.png`, `kn-character-open.png`) matching `kn-character.png` in uniform `192×192` proportions.
- Clicking `.lcd-status` or `.sprite-btn` in `ProfileCardComponent` switches both the mode label and the 2D character image at `72×72`.
- Unit tests and Cypress E2E assert mode image transitions.

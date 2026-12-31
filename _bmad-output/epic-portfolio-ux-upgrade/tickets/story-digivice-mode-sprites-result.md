---
type: result
epic: epic-portfolio-ux-upgrade
story: 15
title: "Mode-specific 2D Digivice pixel-art sprites switching on click"
status: done
covers:
  - REQ-23
okrs:
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Result Receipt — Story 15

## Summary of Changes

- Generated and normalized all 4 Digivice mode sprites (`kn-character.png`, `kn-character-angular.png`, `kn-character-ops.png`, `kn-character-open.png`) to uniform `192×192` bounding-box framing.
- Bound `activeMode()` in `ProfileCardComponent` and enlarged `.pixel-sprite` to `72×72` with zero inner padding.

## Requirement & OKR Traceability

| ID | Status | Evidence |
| --- | --- | --- |
| REQ-23 | Satisfied | `public/kn-character-*.png`, `profile-card.component.*`, `portfolio.cy.ts` |
| OKR-2 | Satisfied | Light/dark Cypress screenshots + GitHub Pages deploy |
| INV-1 | Preserved | Strict TypeScript, CSP, and ESLint gates pass |
| INV-2 | Preserved | Grounded portfolio assets |

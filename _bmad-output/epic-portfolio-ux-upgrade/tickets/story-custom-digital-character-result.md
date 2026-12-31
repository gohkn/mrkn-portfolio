---
type: result
epic: epic-portfolio-ux-upgrade
story: 13
title: "Custom 16-bit pixel-art digital character in ProfileCardComponent"
status: done
covers:
  - REQ-20
okrs:
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Result Receipt — Story 13

## Summary of Changes

- Generated and optimized `public/kn-character.png` modeled on Khai Ning (Mr KN) in a compact 16-bit Pokémon-style pixel-art aesthetic.
- Replaced the placeholder SVG in `ProfileCardComponent` with `img.pixel-sprite` and updated `profile-card.component.spec.ts`.

## Requirement & OKR Traceability

| ID | Status | Evidence |
| --- | --- | --- |
| REQ-20 | Satisfied | `public/kn-character.png`, `profile-card.component.html`, `profile-card.component.scss`, `profile-card.component.spec.ts` |
| OKR-2 | Satisfied | Cypress light/dark screenshots + GitHub Pages deploy |
| INV-1 | Preserved | Zero `any`, zero unsafe DOM APIs, CSP `img-src 'self'` |
| INV-2 | Preserved | Grounded portfolio asset |

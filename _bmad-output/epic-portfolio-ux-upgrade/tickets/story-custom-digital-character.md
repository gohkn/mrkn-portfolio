---
type: story
epic: epic-portfolio-ux-upgrade
id: 13
title: "Custom 16-bit pixel-art digital character in ProfileCardComponent"
status: done
state: done
after:
  - 12
covers:
  - REQ-20
okrs:
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Story 13: Custom 16-Bit Pixel-Art Digital Character

## Acceptance Criteria

- Generate a 16-bit Pokémon-style pixel-art character sprite modeled on Khai Ning (Mr KN) without the crossbody bag and save as `public/kn-character.png`.
- Wire `kn-character.png` into `ProfileCardComponent` with crisp `image-rendering: pixelated` styling and accessible `alt` text.
- Update `profile-card.component.spec.ts` to assert `img.pixel-sprite` `src` and `alt`.

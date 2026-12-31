---
id: 3
status: done
state: done
type: story
title: "Wire interactive Contact card and complete BMAD v7.3.0 setup"
parent: epic-portfolio-ux-upgrade
covers:
  - REQ-05
  - REQ-06
okrs:
  - OKR-1
  - OKR-2
invariants:
  - INV-1
  - INV-2
context:
  - AGENTS.md
  - _bmad/config.toml
  - src/app/features/contact/contact.component.ts
after:
  - 2
refined: true
hitl: false
risk: low
---

# Wire interactive Contact card and complete BMAD v7.3.0 setup

## Description

Bind the Contact page's accent swatch selector visually to the note card, add quick inquiry topic pills, clipboard email copy, and a dynamic `mailto:` link, and complete BMAD v7.3.0 installation (`core-tools` + `method`), `AGENTS.md`, and `_bmad-output/` traceability.

## Requirements

- **REQ-05 — Interactive Contact card:** WHEN a visitor picks a swatch color, selects a topic, copies the email address, or prepares a note on `/contact`, the note card shall tint visually, copy to clipboard, and build an encoded `mailto:` link.
- **REQ-06 (OKR-1) — BMAD v7.3.0 onboarding:** WHEN BMAD scripts run in this repository, `.agents/skills/`, `_bmad/config.toml`, `DESIGN.md`, `AGENTS.md`, and `_bmad-output/` shall validate cleanly via `setup.py --status` and `tickets.py trace`.

## Invariants & Boundaries

- Binding invariants: `INV-1` (Strict CSP & XSS safety), `INV-2` (Grounded portfolio content)
- Must not change: Static deployment compatibility (no server endpoint required).

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| REQ-05 | Select `'cyan'` swatch & `'Architecture Chat'` topic | `[data-swatch="cyan"]` updates card tint; `mailto:` contains topic | Karma `ContactComponent` spec |
| REQ-06 | Run `setup.py --status` and `tickets.py trace` | `current: true` and `clean: true` with zero problems | BMAD CLI verification |

Verify: Run `uv run _bmad/method/scripts/tickets.py trace` and `npm run lint && npm run format:check && npm run test:ci && npm run build`.

## References

- parent — `_bmad-output/epic-portfolio-ux-upgrade/epic-portfolio-ux-upgrade.md`
- context — `AGENTS.md`

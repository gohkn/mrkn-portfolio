---
type: story
epic: epic-portfolio-ux-upgrade
id: 9
title: "Command Palette (Ctrl+K / Cmd+K), Key Trade-Offs, and Interactive Scoring Sandbox"
status: done
state: done
after:
  - 8
covers:
  - REQ-16
okrs:
  - OKR-1
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Story 9: Command Palette (Ctrl+K / Cmd+K), Key Trade-Offs, and Interactive Scoring Sandbox

## Goal

Add developer-native keyboard navigation (`KN-CMD // QUICK JUMP`), senior engineering `KEY TRADE-OFF` rationale on every project case study, and a live Signals-powered interactive scoring sandbox on `/projects`.

## Acceptance Criteria

- Pressing `Ctrl+K`/`⌘K` or clicking `⌘K` in `HeaderComponent` opens `CommandPaletteComponent` with live search across routes, notes, and quick actions.
- Every project in `projects.data.ts` includes a grounded `tradeOff` rendered as `KEY TRADE-OFF`.
- Expanding `bursa-stock-screener` renders the interactive Signals scoring sandbox with live weight adjustments.

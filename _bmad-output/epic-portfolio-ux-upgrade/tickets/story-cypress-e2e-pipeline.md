---
type: story
epic: epic-portfolio-ux-upgrade
id: 11
title: "Cypress E2E testing suite and CI pipeline integration"
status: done
state: done
after:
  - 10
covers:
  - REQ-18
okrs:
  - OKR-1
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Story 11: Cypress E2E Testing Suite and CI Pipeline Integration

## Acceptance Criteria

- `cypress` installed as a devDependency with `0` npm audit vulnerabilities.
- `npm run e2e` executes `cypress/e2e/portfolio.cy.ts` against the production bundle on `127.0.0.1:4300`.
- `.github/workflows/ci.yml` includes an `e2e` job caching `~/.cache/Cypress` and uploading `cypress/screenshots/` on failure.

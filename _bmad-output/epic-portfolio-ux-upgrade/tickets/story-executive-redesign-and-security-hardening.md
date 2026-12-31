---
id: 4
status: done
state: done
type: story
title: "Executive Engineering redesign, branding update, and security hardening"
parent: epic-portfolio-ux-upgrade
covers:
  - REQ-07
  - REQ-08
okrs:
  - OKR-1
  - OKR-2
invariants:
  - INV-1
  - INV-2
context:
  - DESIGN.md
  - AGENTS.md
  - nginx/security-headers.conf
  - .github/workflows/ci.yml
  - package.json
after:
  - 3
refined: true
hitl: false
risk: low
---

# Executive Engineering redesign, branding update, and security hardening

## Description

Transform the portfolio into the **Executive Engineering** layout (`Khai Ning (Mr KN)`, `kn.code.dev@gmail.com`, `ProfileCardComponent`, structured desktop navbar, labeled mobile bottom bar, dark/light AA contrast fixes, clean inquiry form without swatches), upgrade the stack to **Angular 22** + `@angular/build` (`0` npm vulnerabilities across prod and dev), harden Nginx headers and probe 404 handling, sanitize CR/LF `mailto:` inputs (`CWE-93`), and lock down GitHub Actions workflows.

## Requirements

- **REQ-07 (OKR-2) — Executive Engineering redesign & branding:** WHEN the site loads across desktop and mobile, hero visuals shall use `ProfileCardComponent` (removing obsolete chibi illustrations), crisp slate-teal surfaces (`#F8FAFC`/`#0B0F17`), and consistent `Khai Ning (Mr KN)` / `kn.code.dev@gmail.com` branding with high dark/light contrast.
- **REQ-08 (OKR-1) — Full-stack security hardening:** WHEN dependencies, Nginx config, Dockerfile, and GitHub Actions run, `npm audit` shall report 0 vulnerabilities (via Angular 22 + `@angular/build` + `angular-cli-ghpages` 3.1.2), Nginx shall enforce `security-headers.conf` across nested blocks and real 404 probe rejection, CI workflows shall pin third-party SHAs (`trivy-action`), enforce `--ignore-scripts`, and apply least-privilege job permissions.

## Invariants & Boundaries

- Binding invariants: `INV-1` (Strict CSP & XSS safety), `INV-2` (Grounded portfolio content)
- Must not change: Static deployment compatibility (GitHub Pages + non-root Docker Nginx container).

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| REQ-07 | Visit `/`, `/story`, `/projects`, `/capabilities`, `/resume`, `/contact` | Executive cards, `ProfileCardComponent`, `kn.code.dev@gmail.com`, desktop top bar, labeled mobile bottom nav, light/dark AA contrast | Browser inspection + Karma specs |
| REQ-08 | Run `npm audit`, inspect `nginx/security-headers.conf`, `.github/workflows/*.yml`, and `ContactComponent` | 0 npm CVEs; Nginx includes headers in nested locations; Trivy pinned to `v0.36.0` commit SHA; CR/LF stripped from `mailto:` | CLI audit + Karma CWE-93 spec + config review |

Verify: Run `npm run lint && npm run format:check && npm run test:ci && npm run build && npm run build:gh && npm run audit` and `uv run _bmad/method/scripts/tickets.py trace`.

## References

- parent — `_bmad-output/epic-portfolio-ux-upgrade/epic-portfolio-ux-upgrade.md`
- design — `DESIGN.md`
- context — `AGENTS.md`

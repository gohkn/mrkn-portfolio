---
title: "Restore Angular build and add light/dark theme system"
ticket: "1"
status: built
interactive: true
review: "medium"
baseline_revision: "8cb34c9d0a5c38360e57d4732b6ab8ce6e6546de"
---

## Verification & AC Proof

| ID | Implementation (file:line) | Executed Test / Command | Observed Result |
| --- | --- | --- | --- |
| REQ-01 | `angular.json:53`, `angular.json:82`, `.github/workflows/ci.yml:34` | `npm run lint && npm run build` | ESLint passed cleanly; Angular production bundle generated in 6.69s. |
| REQ-02 | `src/app/core/services/theme.service.ts:15`, `src/app/app.config.ts:15`, `src/styles.scss:8` | `npm run test:ci` | `ThemeService` and `HeaderComponent` specs verified `data-theme` switching and persistence. |
| INV-1 | `src/index.html:20`, `src/app/core/services/icon-registry.service.ts:16` | `npm run lint` | Zero `any`, zero `bypassSecurityTrustHtml`, and zero inline `<script>` elements. |
| OKR-1 | `angular.json:82`, `src/app/core/services/theme.service.spec.ts:1` | `npm run test:ci` | 47 of 47 Karma specs passed under ChromeHeadless. |

## Review

- Level: medium — Verified strict TypeScript, Material 3 `theme-type: color-scheme`, CSP compatibility, and WCAG AA contrast ratios in light and dark modes.
- Verdict: Clean.

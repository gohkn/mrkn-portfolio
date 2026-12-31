# Developer & AI Agent Handoff Guide (`mrkn-portfolio`)

Welcome! This guide is written so any developer—or AI coding assistant starting in a fresh chat—can immediately understand the codebase, follow all conventions, and ship changes cleanly.

---

## 1. Project Snapshot

- **Owner:** Khai Ning (Mr KN) — `kn.code.dev@gmail.com`
- **Stack:** Angular 22 (zoneless, standalone components, signals, native `@if`/`@for`), Angular Material 22 (M3), TypeScript 6.0 (strict), SCSS, Karma/Jasmine, Cypress 16.7.0, Nginx 1.27 (unprivileged Alpine Docker), BMAD v7.3.0.
- **Design System:** [`DESIGN.md`](DESIGN.md) ("Executive Engineering" palette with subtle 2D Digivice telemetry accents).
- **Agent Rules:** [`AGENTS.md`](AGENTS.md) (always read this first in a new AI chat).

### Active Routes & Key Features

| Route | Component | Highlights |
| --- | --- | --- |
| `/` | `HomeComponent` | Single-row hero CTAs, 2-tab switcher (`01 · ABOUT ME` / `02 · HOW I WORK`), Latest Note bar, and `ProfileCardComponent` (`KN-LINK // READY` LCD bezel + `public/kn-character.png` pixel sprite + Credly certifications). |
| `/story` | `StoryComponent` | Filterable career timeline (`ERAS`). |
| `/projects` | `ProjectsComponent` | Filterable case studies (`PROJECTS`) with clickable tech tags, system flow diagrams, `KEY TRADE-OFF`, artifact previews, `@empty` reset, and an interactive Signals-powered scoring sandbox on `bursa-stock-screener`. |
| `/capabilities` | `CapabilitiesComponent` | Filterable engineering pillars, certifications, and `SITE ENGINEERING & SECURITY POSTURE` strip. |
| `/notes`, `/notes/:id` | `NotesComponent` | Grounded technical notes (`TECHNICAL_NOTES`) with expandable takeaways and permalink support. |
| `/resume` | `ResumeComponent` | Printable CV view + downloadable PDF (`public/Khai-Ning-Mr-KN-CV.pdf`). |
| `/contact` | `ContactComponent` | Contact channels, CR/LF-safe `mailto:` builder, `Save vCard (.vcf)`, and `Copy Hiring Pitch`. |
| Global (`⌘K` / `Ctrl+K`) | `CommandPaletteComponent` | Keyboard-navigable quick launcher (`ArrowUp`/`ArrowDown`/`Enter`), route jump, note search, and `copy-email` with `MatSnackBar` toast. |

---

## 2. Hard Rules & Guardrails

1. **Privacy / Copy Policy:** Never include personal street/city/country location details (no Putra Heights, Selangor, or Malaysia) anywhere in templates, data files, or metadata.
2. **Zero Unsafe APIs:** Never use `any`, `bypassSecurityTrustHtml`, `[innerHTML]`, `console.log`, `eval`, or `alert`. ESLint (`eslint.config.js`) and SonarQube gates will fail.
3. **Strict CSP Sync:** Keep Content Security Policy synchronized between `src/index.html` and `nginx/security-headers.conf` (`script-src 'self'`). Never enable `optimization.styles.inlineCritical` in `angular.json` and never add inline `<script>` tags.
4. **Component Style Budgets:** Keep every component `.scss` file under **4 KB** (`angular.json` enforces `anyComponentStyle` warning at 4 KB). Put shared utilities/tokens in `src/styles.scss`.
5. **Zoneless & Signals:** Every component must use `ChangeDetectionStrategy.OnPush`, signal APIs (`signal`, `computed`, `input`), and native Angular control flow (`@if`, `@for`).
6. **TypeScript Rules:** Use `interface` for object shapes (`consistent-type-definitions: ['error', 'interface']`), respect `noUncheckedIndexedAccess` and `noPropertyAccessFromIndexSignature`, and use path aliases (`@core/*`, `@shared/*`, `@features/*`).
7. **Offline-Safe Fonts:** Keep `optimization.fonts: false` in `angular.json`.

---

## 3. Where to Edit What

- **Portfolio content** (eras, projects, capabilities, certifications, notes, links, stats): edit `src/app/core/data/*.data.ts` and `src/app/core/models/era.model.ts`.
- **Icons:** Add SVG path arrays in `src/app/core/services/icon-registry.service.ts` and register the key in `IconKey` (`src/app/core/models/era.model.ts`), then update `icon-registry.service.spec.ts`.
- **Static assets** (avatar sprite `kn-character.png`, PDF CV, `favicon.svg`, `robots.txt`): place in `public/` and reference with relative paths (e.g. `src="kn-character.png"`) so both `--base-href /` (Docker/Cypress) and `--base-href /mrkn-portfolio/` (GitHub Pages) resolve cleanly.
- **Nginx headers / routing:** edit `nginx/security-headers.conf` and `nginx/default.conf`.
- **E2E tests:** edit `cypress/e2e/portfolio.cy.ts` (and keep `cypress.config.ts` aligned).

---

## 4. Local Development & Verification

### Prerequisites
- Node.js `>=22.0.0`, npm `>=10.0.0`
- `uv` (for BMAD Python traceability scripts)
- Chrome/Chromium (for Karma headless tests and Cypress E2E)

### Standard Verification Sequence (Run Before Every Push)

```bash
npm run format           # Auto-format with Prettier
npm run format:check     # Verify formatting
npm run lint             # ESLint strict check
npm run test:ci          # Karma/Jasmine headless unit tests (57+ specs)
npm run build:gh         # Production build for GitHub Pages (--base-href /mrkn-portfolio/)
npm run build:docker     # Production build for root/Docker (--base-href /)
npm run audit            # npm audit (prod low+ & all deps high+)
```

### Running Cypress E2E Locally

`npm run e2e` expects the production root bundle (`npm run build:docker`) served on `http://127.0.0.1:4300`:

```bash
npm run build:docker
python3 -m http.server 4300 --bind 127.0.0.1 -d dist/mr-kn-portfolio/browser >/dev/null 2>&1 &
SERVER_PID=$!
sleep 1
npm run e2e
kill $SERVER_PID
```

Cypress screenshots are saved under `cypress/screenshots/portfolio.cy.ts/` (light desktop, dark desktop, projects sandbox, mobile home).

---

## 5. BMAD Ticket & Traceability Workflow

All epics and stories live under `_bmad-output/epic-portfolio-ux-upgrade/`:
- Requirements & Story Coverage Matrix: `_bmad-output/epic-portfolio-ux-upgrade/epic-portfolio-ux-upgrade.md`
- Ticket manifest: `_bmad-output/epic-portfolio-ux-upgrade/tickets/tickets.toml`

When adding a new feature/story (Story 14+):
1. Add a new `REQ-XX` line and Story row to `epic-portfolio-ux-upgrade.md`.
2. Add a matching `[[entry]]` in `tickets.toml` referencing the `REQ-XX` ID and modified `context` files.
3. Create both `story-<slug>.md` (with matching `after:` frontmatter, `status: done`, `state: done`) and `story-<slug>-result.md` under `tickets/`.
4. Verify traceability, zero frontmatter drift, and file completeness in one command:

```bash
npm run bmad:check
# Expect: [bmad-check] OK — epic=epic-portfolio-ux-upgrade, counts={'total': 15, 'done': 15}, reqs=23, drift=0
```

For large new feature tracks beyond `epic-portfolio-ux-upgrade` (now 15/15 `done`), create a new epic/initiative folder and update `active_initiative` in `_bmad/config.toml`.
Skip `_bmad-output/archive/`, `_bmad-output/**/archive-v6/`, and `.v6-v7-migration-backup-*/` in searches unless explicitly requested.

---

## 6. CI/CD & Deployment

- **`.github/workflows/ci.yml`** runs on pushes/PRs to `main`:
  1. `Lint, Test & Audit` (ESLint, Prettier, Karma, `build` + `build:gh`, `npm audit`, `npm run bmad:check`)
  2. `SonarQube Analysis` (when configured)
  3. `Docker Build & Scan` (Nginx container runtime CSP/404 smoke test + pinned Trivy scan)
  4. `Cypress E2E` (builds production bundle, runs `cypress/e2e/portfolio.cy.ts`, uploads screenshot artifacts)
- **`.github/workflows/deploy.yml`** runs on pushes to `main`, re-verifies lint + unit tests, builds with `--base-href /mrkn-portfolio/`, and deploys to GitHub Pages.
- After pushing to `main`, monitor workflows with:

```bash
gh run list --branch main --limit 4
gh run watch <run-id> --exit-status
```

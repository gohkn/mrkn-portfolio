<!-- Verified 2026-12-30 against working tree (Angular 22, Digivice 2D UI, Command Palette, Cypress E2E, custom pixel sprite). -->

# mrkn-portfolio

Personal portfolio for Khai Ning (Mr KN) (`kn.code.dev@gmail.com`) built with Angular 22 (zoneless, standalone components, signals, Material 3), `@angular/build`, TypeScript 6.0, SCSS, Karma/Jasmine, Cypress 16.7.0 E2E, and hardened unprivileged Nginx Docker hosting. BMAD v7.3.0 planning and ticket trees live under `_bmad-output/`. See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the full developer & multi-chat handoff guide.

## Policy

- Never use `any`, `bypassSecurityTrustHtml`, `[innerHTML]`, `console.log`, `eval`, or `alert` — ESLint (`eslint.config.js`) and SonarQube gates enforce strict rules.
- Never include personal location details (no Putra Heights, Selangor, or Malaysia) in copy, metadata, or templates.
- Keep Content Security Policy synchronized between `src/index.html` and `nginx/security-headers.conf` (`script-src 'self'`). Never enable `optimization.styles.inlineCritical` in `angular.json` because deferred stylesheet `onload` attributes are blocked by CSP.
- Keep component `.scss` files under the 4 KB `anyComponentStyle` budget; place shared tokens/utilities in `src/styles.scss`.
- Skip `_bmad-output/archive/`, `_bmad-output/**/archive-v6/`, and `.v6-v7-migration-backup-*/` in searches and reads unless explicitly asked.
- Never hand-edit `_bmad/scripts/` or commit `_bmad/custom/*.user.toml`.

## Where things are

- Editing UI components, theme tokens, or layouts: follow `DESIGN.md` and `CONTRIBUTING.md`.
- Editing portfolio content (timeline eras, projects, capabilities, certifications, technical notes, links, stats): update `src/app/core/data/*.data.ts` and `src/app/core/models/era.model.ts` rather than hardcoding copy in templates.
- Adding SVG icons: add path arrays in `src/app/core/services/icon-registry.service.ts` and add the key to `IconKey` in `src/app/core/models/era.model.ts` (update `icon-registry.service.spec.ts`).
- Updating static assets (`kn-character.png`, PDF CV, `favicon.svg`, `robots.txt`): place in `public/` and reference with relative paths (`src="kn-character.png"`) so both `/` and `/mrkn-portfolio/` base-hrefs work.
- Updating Nginx security headers: edit `nginx/security-headers.conf` (included across `server` and nested `location` blocks in `nginx/default.conf` so `add_header` never drops in nested locations).
- Running BMAD workflows or reading ticket trees: skills live in `.agents/skills/`, config in `_bmad/config.toml`, and ticket status/traceability/drift checks run via `npm run bmad:check` (`scripts/bmad-check.py`).

## Running and verifying

- Required tools: Node.js `>=22.0.0`, npm `>=10.0.0`, `uv` (for BMAD Python scripts), and Chrome/Chromium (Karma + Cypress).
- Verify changes before committing: `npm run lint && npm run format:check && npm run test:ci && npm run build:gh && npm run build:docker && npm run audit && npm run bmad:check` (plus `npm run e2e` against `dist/mr-kn-portfolio/browser` on `http://127.0.0.1:4300`).
- Use `npm run build:gh` for GitHub Pages (`--base-href /mrkn-portfolio/`) and `npm run build:docker` for container/Cypress builds (`--base-href /`).
- `optimization.fonts` is `false` in `angular.json` so builds never fail offline or behind proxies; `src/index.html` retains the Google Fonts `<link>` for browser runtime loading.

## Conventions that differ from defaults

- App runs zoneless (`provideZonelessChangeDetection()`): components must use `ChangeDetectionStrategy.OnPush`, signals (`signal`, `computed`, `input`), and native Angular control flow (`@if`, `@for`).
- ESLint enforces `@typescript-eslint/consistent-type-definitions: ['error', 'interface']`: use `interface` for object shapes and `type` only for unions/aliases.
- TypeScript enables `noUncheckedIndexedAccess` and `noPropertyAccessFromIndexSignature`.
- Use path aliases `@core/*`, `@shared/*`, `@features/*` defined in `tsconfig.json` (no deprecated `baseUrl` for TypeScript 6 compatibility).

## Known pitfalls

- Unit tests (`tsconfig.spec.json` + Karma via `@angular/build:karma`) require `provideZonelessChangeDetection()` in `TestBed.configureTestingModule`; set signal inputs via `fixture.componentRef.setInput(...)`. Do not re-add `@angular-devkit/build-angular/plugins/karma` to `karma.conf.js`.
- Dark/light theme initialization must run inside Angular (`provideAppInitializer` / `ThemeService`) without adding inline `<script>` blocks to `src/index.html`.
- `Dockerfile` copies `public/` and `src/` explicitly; place static files in `public/` or update `Dockerfile`.

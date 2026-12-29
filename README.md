# Khai Ning (Mr KN) — Senior Full-Stack Engineer Portfolio

Personal portfolio site for **Khai Ning (Mr KN)** (`kn.code.dev@gmail.com`) built with **Angular 22**, **Angular Material 22**, and a hardened **Nginx** Docker image. Deployable to GitHub Pages or any container host.

## Tech Stack

- **Angular 22** (zoneless change detection, signals, native control flow, standalone components, `@angular/build`)
- **Angular Material 22** (M3 color-scheme theme for light and dark modes)
- **TypeScript 6.0** in strict mode
- **SCSS** for component and global design tokens (`DESIGN.md`)
- **Karma + Jasmine** for unit tests with SonarQube-compatible coverage output
- **ESLint 10 + Prettier** for code quality
- **Nginx 1.27** (unprivileged Alpine) for hardened static SPA hosting
- **GitHub Actions** for CI/CD, pinned Trivy vulnerability scanning, and SonarQube analysis

## Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── data/           # Content (eras, projects, capabilities, certifications, site config)
│   │   ├── models/         # TypeScript interfaces and types
│   │   └── services/       # IconRegistryService (safe SVG mapping), ThemeService (light/dark)
│   ├── shared/
│   │   └── components/     # Header, BottomNav, ProfileCard, EraCard, Icon
│   ├── features/
│   │   ├── home/           # / route (hero + Engineering Profile card + pathways)
│   │   ├── story/          # /story route (filterable Experience timeline)
│   │   ├── projects/       # /projects route (filterable Selected Work showcase)
│   │   ├── capabilities/   # /capabilities route (filterable pillars + certifications)
│   │   ├── resume/         # /resume route (printable CV + copy summary)
│   │   └── contact/        # /contact route (channels + validated CR/LF-safe inquiry card)
│   ├── app.component.*     # Root shell + skip link + footer
│   ├── app.config.ts       # Zoneless + ThemeService initializer + router config
│   └── app.routes.ts       # Lazy-loaded routes
├── styles.scss             # Executive Engineering light/dark tokens + Material 3 theme
└── index.html              # CSP meta tag included
nginx/
├── nginx.conf              # Main server config
├── default.conf            # Site config with SPA routing, HTTP method allowlist, and asset caching
└── security-headers.conf   # Shared CSP, framing, COOP/CORP, and Permissions-Policy headers
public/                     # Static assets (favicon.svg, robots.txt)
.agents/skills/             # BMAD Method v7.3.0 (core-tools + method) agent skills
_bmad/                      # BMAD runtime configuration & scripts
_bmad-output/               # BMAD specs, epics, stories, and result receipts
DESIGN.md                   # Portfolio design system tokens (BMAD design_system)
AGENTS.md                   # Verified repository agent instructions
.github/workflows/          # CI (pinned Trivy SHA), GitHub Pages deploy, and dep updates
```

## Code Quality & Security Features

- **Zoneless** — no Zone.js, faster, modern Angular default
- **Signals everywhere** — `input.required()`, `signal()`, `computed()`
- **No `bypassSecurityTrustHtml`** — icons rendered via typed `IconRegistryService`, not `[innerHTML]`
- **No `any`** — ESLint blocks it; strict TypeScript enforces `noUncheckedIndexedAccess` and `noPropertyAccessFromIndexSignature`
- **CR/LF injection protection** — Contact `mailto:` generator strips CR/LF characters (`CWE-93`) and enforces strict field length bounds
- **Unit tests** — every component and service has a `.spec.ts`
- **SonarQube ready** — `sonar-project.properties` + Karma reporter output `lcov.info` and `sonar-report.xml`
- **Content Security Policy** — strict CSP in `src/index.html` and mirrored in `nginx/security-headers.conf` across server and nested Nginx blocks
- **Security headers** — `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `X-Permitted-Cross-Domain-Policies`
- **Nginx method & probe defense** — restricts HTTP methods to `GET`/`HEAD`/`OPTIONS`, disables `autoindex`, blocks dotfiles/probes with real 404 responses
- **Rate limiting** — Nginx rate limit zone (10 req/s per IP)
- **Non-root container** — `nginxinc/nginx-unprivileged` runs as UID 101 with `apk upgrade --no-cache` and `--ignore-scripts` builder installs
- **Read-only filesystem** in `docker-compose.yml` (writable tmpfs only for `/tmp`, `/var/cache/nginx`, `/var/run`)
- **Capability drop** — all Linux capabilities dropped at runtime (`--cap-drop=ALL`, `no-new-privileges`)
- **Pinned Trivy scan** — CI scans Docker image via SHA-pinned `aquasecurity/trivy-action`
- **Clean dependency audit** — zero vulnerabilities across production and development dependencies (`npm audit`)

## Local Development

### Prerequisites

- Node.js 22+
- npm 10+

### Run

```bash
npm install
npm start                     # http://localhost:4200
```

### Quality scripts

```bash
npm run lint                  # ESLint check
npm run format                # Prettier format
npm run format:check          # Prettier check (CI)
npm run test                  # Karma watch mode
npm run test:ci               # Headless Chrome CI tests with coverage + Sonar report
npm run audit                 # npm audit (prod low+ & all deps high+)
```

## Building

```bash
npm run build                 # Default (production)
npm run build:gh              # For GitHub Pages (base-href=/mrkn-portfolio/)
npm run build:docker          # For Docker (base-href=/)
```

## Docker

### Build & run locally

```bash
docker compose up --build
```

Open http://localhost:8080

### Standalone build

```bash
docker build -t mrkn-portfolio:latest .
docker run --rm -p 8080:8080 \
  --read-only \
  --tmpfs /tmp:size=64m \
  --tmpfs /var/cache/nginx:size=32m \
  --tmpfs /var/run:size=4m \
  --cap-drop=ALL \
  --security-opt no-new-privileges:true \
  mrkn-portfolio:latest
```

### Hosting options

The Docker image is portable to any container runtime — Azure Container Apps, Google Cloud Run, AWS App Runner, Kubernetes, Docker Swarm, etc. For a static-only deploy, GitHub Pages is included via `.github/workflows/deploy.yml`.

## Deploying to GitHub Pages

The workflow at `.github/workflows/deploy.yml` auto-deploys on push to `main` with job-scoped least-privilege permissions (`contents: read` at workflow scope; `pages: write` / `id-token: write` scoped to the `deploy` job).

1. Ensure repo **Settings → Pages → Source** is set to **GitHub Actions**.
2. Push to `main` — CI/CD builds with `--base-href /mrkn-portfolio/`, copies `index.html` to `404.html` for SPA fallback, and publishes to `https://gohkn.github.io/mrkn-portfolio/`.

## SonarQube Setup

- `sonar-project.properties` defines project key, sources, and coverage paths.
- `karma.conf.js` outputs `lcov.info` and `sonar-report.xml` to `coverage/mr-kn-portfolio/`.
- `.github/workflows/ci.yml` runs `SonarSource/sonarqube-scan-action@v4` when `SONAR_TOKEN` and `SONAR_HOST_URL` secrets are configured.

## Editing Content

Content is decoupled from templates — edit these files:

| What | Where |
|---|---|
| Career timeline (eras) | `src/app/core/data/eras.data.ts` |
| Selected work (projects) | `src/app/core/data/projects.data.ts` |
| Capability cards | `src/app/core/data/capabilities.data.ts` |
| Certifications | `src/app/core/data/certifications.data.ts` |
| Stats, contact links, site meta (`kn.code.dev@gmail.com`) | `src/app/core/data/site-config.data.ts` |
| Engineering Profile Card rows | `src/app/shared/components/profile-card/profile-card.component.ts` |
| Header monogram `KN` & links | `src/app/shared/components/header/header.component.html` |

## BMAD Method (v7.3.0)

This repository includes **BMAD Method v7.3.0** (`core-tools` + `method`) installed in `.agents/skills/` and configured in `_bmad/config.toml`:

```bash
# Check BMAD module status
uv run .agents/skills/bmad/scripts/setup.py --project-root . --skill .agents/skills/bmad --root .agents/skills --status

# Inspect active ticket tree and traceability
uv run _bmad/method/scripts/tickets.py status
uv run _bmad/method/scripts/tickets.py trace
```

- Design system contract: `DESIGN.md`
- Verified repo instructions: `AGENTS.md`
- Active epic & stories: `_bmad-output/epic-portfolio-ux-upgrade/`

## License

MIT for code. Content © Khai Ning (Mr KN).

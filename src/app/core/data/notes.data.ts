import { TechnicalNote } from '../models/era.model';

export const TECHNICAL_NOTES: readonly TechnicalNote[] = [
  {
    id: 'zoneless-angular-strict-csp',
    topic: 'FRONTEND & SECURITY',
    readTime: '3 MIN READ',
    title: 'Zoneless Angular 22 with Strict CSP (script-src self)',
    summary:
      'Eliminating unsafe-inline scripts and innerHTML icon injection in Angular 22 without sacrificing dark/light theme initialization or developer ergonomics.',
    takeaways: [
      'Initialize theme state via provideAppInitializer and ThemeService instead of inline <script> blocks in index.html.',
      'Replace [innerHTML] and bypassSecurityTrustHtml with a closed IconKey union and typed SVG path arrays in IconRegistryService.',
      'Keep optimization.styles.inlineCritical disabled in angular.json so deferred stylesheet onload attributes never violate script-src self.',
    ],
    tags: ['Angular 22', 'Zoneless', 'CSP', 'Signals', 'XSS Defense'],
  },
  {
    id: 'sonarqube-angular-ci-gates',
    topic: 'QUALITY ENGINEERING',
    readTime: '3 MIN READ',
    title: 'Reliable SonarQube Coverage Gates for Enterprise Angular CI',
    summary:
      'Preventing coverage-path mismatches and flaky headless browser runs across TFS, Azure DevOps, and GitLab CI pipelines.',
    takeaways: [
      'Use @angular/build:karma with ChromeHeadlessCI and explicit istanbul-lib-instrument coverage output.',
      'Emit both lcov.info and generic test execution XML from a single deterministic CI step.',
      'Enforce provideZonelessChangeDetection() and strict TypeScript rules (no any, noUncheckedIndexedAccess) so tests stay fast and isolated.',
    ],
    tags: ['Karma / Jasmine', 'SonarQube', 'Azure DevOps', 'GitLab CI'],
  },
  {
    id: 'unprivileged-nginx-spa-containers',
    topic: 'CONTAINERS & OPS',
    readTime: '3 MIN READ',
    title: 'Hardening Static SPA Containers with Unprivileged Nginx',
    summary:
      'Running Angular production bundles inside a non-root, read-only Nginx Alpine container with defense-in-depth HTTP security headers.',
    takeaways: [
      'Include security-headers.conf inside both server and nested location blocks because Nginx add_header directives do not inherit when a nested block defines its own.',
      'Drop all Linux capabilities, run as an unprivileged user, and return real 404 responses for unknown static asset probes.',
      'Scan built images with Trivy and pin third-party GitHub Actions by commit SHA.',
    ],
    tags: ['Nginx', 'Docker', 'Trivy', 'Security Headers'],
  },
  {
    id: 'cypress-lighthouse-github-pages-ci',
    topic: 'QUALITY ENGINEERING',
    readTime: '3 MIN READ',
    title: 'Deterministic Cypress E2E & Lighthouse Gates for Angular',
    summary:
      'Testing production Angular bundles against a local static server with viewport overflow checks, screenshot artifacts, and automated Lighthouse thresholds.',
    takeaways: [
      'Serve dist/<app>/browser with --base-href / before running Cypress so routing, CSP headers, and static assets match production.',
      'Assert zero horizontal overflow at both desktop (1280x800) and mobile (390x844) viewports across every lazy-loaded route.',
      'Gate CI on Lighthouse Accessibility, Best Practices, and SEO >= 90 alongside Performance >= 80 with job summary reporting.',
    ],
    tags: ['Cypress', 'Lighthouse', 'GitHub Actions', 'CI/CD'],
  },
  {
    id: 'dotnet-controlm-batch-resilience',
    topic: 'BACKEND & OPS',
    readTime: '4 MIN READ',
    title: 'Idempotent .NET Core Batch & Control-M Recovery Patterns',
    summary:
      'Designing financial EOD jobs and downstream SQL Server pipelines so failed Control-M steps can be safely re-run without duplicate settlements.',
    takeaways: [
      'Key every batch unit by business date + deterministic correlation ID so retries upsert cleanly instead of duplicating ledger rows.',
      'Separate fast validation gates from heavy set-based SQL Server stored procedures with explicit transaction boundaries.',
      'Emit structured exit codes and concise runbook diagnostics so L3 operations can triage and rerun from the exact failed step.',
    ],
    tags: ['.NET Core', 'Control-M', 'SQL Server', 'Resilience'],
  },
] as const;

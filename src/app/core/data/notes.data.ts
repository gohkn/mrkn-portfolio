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
] as const;

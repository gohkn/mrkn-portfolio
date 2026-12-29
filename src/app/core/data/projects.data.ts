import { ProjectItem } from '../models/era.model';

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'trading-floor-platform',
    category: 'banking',
    categoryLabel: 'INVESTMENT BANKING',
    period: '2022 – Now',
    iconColor: 'orange',
    iconKey: 'cloud',
    title: 'Trading-Floor Applications & Batch Layer',
    summary:
      'High-availability Angular frontends paired with .NET Core services and SQL Server for trading-floor operations and downstream regulatory reporting.',
    architecture:
      'Containerized workloads migrating onto Kubernetes with Control-M orchestrating overnight batch dependencies, governed by Azure DevOps, GitLab CI, and SonarQube coverage gates.',
    deliveryNotes: [
      'Audit-trailed change controls and segregation of duties across environments',
      'Overnight Control-M batch orchestration feeding downstream regulatory reporting',
      'L3 production engineering with runbook-first incident management',
    ],
    tags: ['Angular', '.NET Core', 'SQL Server', 'Kubernetes', 'Control-M', 'GitLab CI'],
  },
  {
    id: 'transit-ops-dashboards',
    category: 'transit',
    categoryLabel: 'PUBLIC TRANSIT',
    period: '2018 – 2022',
    iconColor: 'green',
    iconKey: 'monitor',
    title: 'Transit Operational Dashboards & CI/CD',
    summary:
      'Network-wide operational dashboards and internal management platforms built for public-sector transit teams using React.js, Node.js, and .NET Core.',
    architecture:
      'Modular TypeScript SPA interfaces backed by RESTful APIs and SQL Server, replacing manual TFS deployments with automated Azure DevOps YAML pipelines.',
    deliveryNotes: [
      'Transitioned manual deployment handoffs into repeatable YAML CI/CD pipelines',
      'Consolidated operational visibility across internal transit network tools',
      'Enforced TypeScript-first SPA conventions for multi-team maintainability',
    ],
    tags: ['React.js', 'Node.js', '.NET Core', 'TypeScript', 'SQL Server', 'Azure DevOps'],
  },
  {
    id: 'bursa-stock-screener',
    category: 'side-builds',
    categoryLabel: 'INDEPENDENT BUILD',
    period: 'Python / Finance',
    iconColor: 'purple',
    iconKey: 'chart',
    title: 'Bursa Malaysia Multi-Factor Stock Screener',
    summary:
      'Automated equity screening and portfolio-construction utility for Bursa Malaysia equities with repeatable fundamental scoring and CSV export.',
    architecture:
      'Python ingestion pipeline retrieving financial series via Yahoo Finance API, normalizing ratios in Pandas, scoring candidates via multi-factor value weights, and exporting allocation sheets.',
    deliveryNotes: [
      'Multi-factor value scoring across valuation and balance-sheet fundamentals',
      'Deterministic portfolio allocation builder with structured CSV export',
      'Documented CLI workflow built for repeatable weekly screening',
    ],
    tags: ['Python', 'Pandas', 'Yahoo Finance API', 'Value Scoring', 'CSV Export'],
  },
  {
    id: 'angular-sonarqube-skill',
    category: 'tooling',
    categoryLabel: 'QUALITY ENGINEERING',
    period: 'Tooling',
    iconColor: 'cyan',
    iconKey: 'code',
    title: 'Reusable Angular SonarQube Test Kit',
    summary:
      'Standardized Angular testing configuration and Karma + Jasmine reporting pipeline engineered to satisfy SonarQube quality gates in TFS and CI.',
    architecture:
      'Combines headless Chrome Karma execution with lcov coverage and SonarQube generic execution XML reporters orchestrated via PowerShell and CI steps.',
    deliveryNotes: [
      'Produces SonarQube-compatible lcov.info and sonar-report.xml reliably',
      'Enforces zoneless test isolation and strict zero-any type discipline',
      'Prevents recurring coverage-path mismatches across enterprise CI builds',
    ],
    tags: ['Angular', 'Karma / Jasmine', 'SonarQube', 'PowerShell', 'TFS / CI'],
  },
  {
    id: 'mrkn-portfolio-bmad',
    category: 'tooling',
    categoryLabel: 'ARCHITECTURE & SECURITY',
    period: '2026',
    iconColor: 'pink',
    iconKey: 'shield',
    title: 'Hardened Angular 22 Portfolio & BMAD Delivery',
    summary:
      'Zoneless, signals-first Angular 22 + Material 3 portfolio hardened with strict CSP, unprivileged Nginx Alpine hosting, Trivy scanning, and BMAD v7.3.0.',
    architecture:
      'Defense-in-depth security headers enforced across every Nginx location block, non-root read-only container runtime, and traceable BMAD specifications in _bmad-output/.',
    deliveryNotes: [
      'Zero bypassSecurityTrustHtml — closed typed SVG IconRegistryService',
      'Unprivileged Nginx 1.27 container dropping all Linux capabilities',
      'BMAD v7.3.0 specs, DESIGN.md system tokens, and AGENTS.md context',
    ],
    tags: ['Angular 22', 'Material 3', 'Docker', 'Nginx', 'BMAD Method', 'Trivy'],
    repoUrl: 'https://github.com/gohkn/mrkn-portfolio',
  },
] as const;

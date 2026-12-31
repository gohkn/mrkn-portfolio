import { ProjectItem } from '../models/era.model';

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'trading-floor-platform',
    category: 'banking',
    categoryLabel: 'INVESTMENT BANKING',
    period: '2022 – Now',
    roleScope: 'Full-Stack & L3 Production Engineering',
    iconColor: 'orange',
    iconKey: 'cloud',
    title: 'Trading-Floor Applications & Batch Layer',
    summary:
      'High-availability Angular frontends paired with .NET Core services and SQL Server for trading-floor operations and downstream regulatory reporting.',
    architecture:
      'Containerized workloads migrating onto Kubernetes with Control-M orchestrating overnight batch dependencies, governed by Azure DevOps, GitLab CI, and SonarQube coverage gates.',
    architectureFlow: [
      'Angular UI',
      '.NET Core API',
      'SQL Server',
      'Control-M Batch',
      'Kubernetes',
    ],
    flowDetails: {
      'Angular UI': 'Strict TypeScript SPA with role-based views and audit-trailed actions.',
      '.NET Core API': 'Stateless REST services with structured logging and resilience policies.',
      'SQL Server': 'Transactional ledger persistence and set-based EOD reporting queries.',
      'Control-M Batch': 'Dependency-ordered overnight job chains with deterministic rerun points.',
      Kubernetes: 'Rolling zero-downtime pod deployments with health probes and resource limits.',
    },
    caseStudy: {
      problem:
        'Trading-floor operations and overnight regulatory reporting require strict auditability, zero-downtime releases, and dependable batch dependency handling.',
      approach:
        'Built modular Angular UIs and .NET Core APIs backed by SQL Server, migrating workloads to Kubernetes with Control-M batch scheduling and CI quality gates.',
      outcome:
        'Consistent L3 production stability with runbook-backed incident response, segregation of duties, and repeatable SonarQube-gated deployments.',
      tradeOff:
        'Kept Control-M for cross-system overnight batch dependencies while moving stateless web/API tiers onto Kubernetes, avoiding a risky big-bang scheduler rewrite.',
    },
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
    roleScope: 'Full-Stack & CI/CD Delivery',
    iconColor: 'green',
    iconKey: 'monitor',
    title: 'Transit Operational Dashboards & CI/CD',
    summary:
      'Network-wide operational dashboards and internal management platforms built for public-sector transit teams using React.js, Node.js, and .NET Core.',
    architecture:
      'Modular TypeScript SPA interfaces backed by RESTful APIs and SQL Server, replacing manual TFS deployments with automated Azure DevOps YAML pipelines.',
    architectureFlow: ['React.js SPA', 'Node.js / .NET Core', 'SQL Server', 'Azure DevOps YAML'],
    flowDetails: {
      'React.js SPA': 'TypeScript operational consoles unifying multi-team transit workflows.',
      'Node.js / .NET Core': 'RESTful backend services bridging legacy and modern transit APIs.',
      'SQL Server': 'Centralized operational telemetry and historical reporting store.',
      'Azure DevOps YAML': 'Code-reviewed build/release pipelines replacing manual TFS handoffs.',
    },
    caseStudy: {
      problem:
        'Transit operations relied on fragmented internal tools and manual TFS release handoffs that slowed multi-team delivery.',
      approach:
        'Delivered TypeScript/React.js operational dashboards over Node.js and .NET Core APIs, and standardized releases on Azure DevOps YAML pipelines.',
      outcome:
        'Unified operational visibility across transit teams and eliminated manual deployment steps with repeatable CI/CD pipelines.',
      tradeOff:
        'Adopted declarative Azure DevOps YAML pipelines over legacy GUI release definitions so pipeline changes could be code-reviewed alongside application code.',
    },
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
    roleScope: 'Sole Author',
    iconColor: 'purple',
    iconKey: 'chart',
    title: 'Bursa Multi-Factor Stock Screener',
    summary:
      'Automated equity screening and portfolio-construction utility for regional equities with repeatable fundamental scoring and CSV export.',
    architecture:
      'Python ingestion pipeline retrieving financial series via Yahoo Finance API, normalizing ratios in Pandas, scoring candidates via multi-factor value weights, and exporting allocation sheets.',
    architectureFlow: [
      'Yahoo Finance API',
      'Python Ingest',
      'Pandas Normalization',
      'Value Scoring',
      'CSV Export',
    ],
    flowDetails: {
      'Yahoo Finance API':
        'Pulls fundamental valuation ratios and price history for regional equities.',
      'Python Ingest': 'Validates missing fields and normalizes ticker metadata deterministically.',
      'Pandas Normalization': 'Vectorized cleaning and outlier clamping across P/E, P/B, and ROE.',
      'Value Scoring': 'Applies configurable multi-factor weights to rank top value candidates.',
      'CSV Export': 'Outputs diffable, timestamped allocation sheets for weekly portfolio reviews.',
    },
    caseStudy: {
      problem:
        'Manual fundamental screening across regional equities is repetitive and prone to inconsistent weighting across weekly reviews.',
      approach:
        'Built a Python + Pandas CLI pipeline that ingests financial data via Yahoo Finance API, normalizes valuation ratios, and applies multi-factor scoring.',
      outcome:
        'Repeatable weekly screening workflow producing deterministic portfolio allocation sheets exported directly to CSV.',
      tradeOff:
        'Chose a deterministic CLI + CSV workflow over a stateful database UI to keep weekly screening reproducible, diffable, and dependency-light.',
    },
    deliveryNotes: [
      'Multi-factor value scoring across valuation and balance-sheet fundamentals',
      'Deterministic portfolio allocation builder with structured CSV export',
      'Documented CLI workflow built for repeatable weekly screening',
    ],
    tags: ['Python', 'Pandas', 'Yahoo Finance API', 'Value Scoring', 'CSV Export'],
    artifactPreview: {
      label: 'SAMPLE CSV OUTPUT SCHEMA',
      code: 'ticker,pe_ratio,pb_ratio,roe_pct,value_score,target_weight\nEQUITY_A,9.4,0.85,14.2,86.5,0.20\nEQUITY_B,11.1,1.02,16.8,82.0,0.20',
    },
  },
  {
    id: 'angular-sonarqube-skill',
    category: 'tooling',
    categoryLabel: 'QUALITY ENGINEERING',
    period: 'Tooling',
    roleScope: 'Sole Author',
    iconColor: 'cyan',
    iconKey: 'code',
    title: 'Reusable Angular SonarQube Test Kit',
    summary:
      'Standardized Angular testing configuration and Karma + Jasmine reporting pipeline engineered to satisfy SonarQube quality gates in TFS and CI.',
    architecture:
      'Combines headless Chrome Karma execution with lcov coverage and SonarQube generic execution XML reporters orchestrated via PowerShell and CI steps.',
    architectureFlow: ['Zoneless Specs', 'Karma Headless', 'lcov + XML Reports', 'SonarQube Gate'],
    flowDetails: {
      'Zoneless Specs':
        'Isolated TestBed specs using provideZonelessChangeDetection() and signal inputs.',
      'Karma Headless':
        'Deterministic ChromeHeadlessCI runner with zero sandbox/timeout flakiness.',
      'lcov + XML Reports': 'Emits aligned lcov.info and generic test execution XML in one pass.',
      'SonarQube Gate': 'Enforces coverage and zero-code-smell gates before merge.',
    },
    caseStudy: {
      problem:
        'Enterprise Angular pipelines frequently fail SonarQube gates due to coverage-path mismatches and non-isolated test configurations.',
      approach:
        'Packaged a reusable Karma + Jasmine headless Chrome setup with lcov and generic XML reporters orchestrated through PowerShell and CI.',
      outcome:
        'Reliable lcov.info and sonar-report.xml generation across enterprise CI builds with zoneless test isolation and strict zero-any typing.',
      tradeOff:
        'Standardized on ChromeHeadlessCI + explicit lcov paths instead of per-repo custom scripts so enterprise teams pass SonarQube without drift.',
    },
    deliveryNotes: [
      'Produces SonarQube-compatible lcov.info and sonar-report.xml reliably',
      'Enforces zoneless test isolation and strict zero-any type discipline',
      'Prevents recurring coverage-path mismatches across enterprise CI builds',
    ],
    tags: ['Angular', 'Karma / Jasmine', 'SonarQube', 'PowerShell', 'TFS / CI'],
    artifactPreview: {
      label: 'SONAR-PROJECT.PROPERTIES EXCERPT',
      code: 'sonar.javascript.lcov.reportPaths=coverage/mr-kn-portfolio/lcov.info\nsonar.testExecutionReportPaths=coverage/sonar-report.xml\nsonar.exclusions=**/*.spec.ts,**/dist/**',
    },
  },
  {
    id: 'mrkn-portfolio-bmad',
    category: 'tooling',
    categoryLabel: 'ARCHITECTURE & SECURITY',
    period: '2026',
    roleScope: 'Sole Author',
    iconColor: 'pink',
    iconKey: 'shield',
    title: 'Hardened Angular 22 Portfolio & BMAD Delivery',
    summary:
      'Zoneless, signals-first Angular 22 + Material 3 portfolio hardened with strict CSP, unprivileged Nginx Alpine hosting, Trivy scanning, and BMAD v7.3.0.',
    architecture:
      'Defense-in-depth security headers enforced across every Nginx location block, non-root read-only container runtime, and traceable BMAD specifications in _bmad-output/.',
    architectureFlow: [
      'Angular 22 Signals',
      'Typed SVG Registry',
      'Strict CSP',
      'Unprivileged Nginx',
      'Trivy + CI',
    ],
    flowDetails: {
      'Angular 22 Signals': 'Zoneless OnPush components with fine-grained reactive signals.',
      'Typed SVG Registry': 'Closed IconKey union and path arrays replacing innerHTML injection.',
      'Strict CSP': 'Synchronized script-src self policy across index.html and Nginx.',
      'Unprivileged Nginx':
        'Non-root UID 101 Alpine runtime with read-only filesystem and dropped caps.',
      'Trivy + CI': 'Automated CVE scanning, Cypress E2E, Lighthouse gates, and BMAD bmad:check.',
    },
    caseStudy: {
      problem:
        'Portfolio sites often accumulate vulnerable dependencies, permissive CSP rules, and undocumented UI decisions.',
      approach:
        'Upgraded to zoneless Angular 22 + @angular/build, replaced innerHTML icons with a typed SVG registry, hardened Nginx/Docker, and tracked delivery with BMAD v7.3.0.',
      outcome:
        'Zero npm vulnerabilities, Trivy-scanned unprivileged container hosting, strict script-src self CSP, and traceable requirements in _bmad-output/.',
      tradeOff:
        'Disabled build-time inlineCritical CSS and avoided inline <script> blocks so strict script-src self CSP holds without unsafe-inline workarounds.',
    },
    deliveryNotes: [
      'Zero bypassSecurityTrustHtml — closed typed SVG IconRegistryService',
      'Unprivileged Nginx 1.27 container dropping all Linux capabilities',
      'BMAD v7.3.0 specs, DESIGN.md system tokens, and AGENTS.md context',
    ],
    tags: ['Angular 22', 'Material 3', 'Docker', 'Nginx', 'BMAD Method', 'Trivy'],
    repoUrl: 'https://github.com/gohkn/mrkn-portfolio',
  },
] as const;

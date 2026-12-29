import { Era } from '../models/era.model';

export const ERAS: readonly Era[] = [
  {
    date: '2014 – 2018',
    iconColor: 'cyan',
    iconKey: 'code',
    title: 'Software Engineer · Enterprise Foundations',
    description:
      'Delivered end-to-end enterprise web applications using .NET Framework, SQL Server, AngularJS, and jQuery on Windows Server and IIS. Established core production engineering habits around maintainability, incident triage, and data integrity.',
    tags: ['C# / .NET Framework', 'SQL Server', 'jQuery', 'AngularJS', 'IIS', 'Windows Server'],
    footerItems: ['Enterprise Web Apps', 'Internal Tools', 'Reporting Systems', 'L2 Support'],
  },
  {
    date: '2018 – 2022',
    iconColor: 'green',
    iconKey: 'monitor',
    title: 'Full-Stack Developer · Public Transit & Operations',
    description:
      'Engineered operational dashboards and internal web platforms for public-sector transit networks using React.js, Node.js, and .NET Core. Modernized legacy TFS release workflows into automated Azure DevOps YAML CI/CD pipelines.',
    tags: [
      'React.js',
      'Node.js',
      '.NET Core',
      'TypeScript',
      'SQL Server',
      'Azure DevOps',
      'REST APIs',
    ],
    footerItems: [
      'Operational Dashboards',
      'Internal Platforms',
      'Pipeline Automation',
      'SPA Architecture',
    ],
  },
  {
    date: '2022 – Now',
    iconColor: 'orange',
    iconKey: 'cloud',
    title: 'Senior Engineer · Investment Banking',
    description:
      'Architect and maintain trading-floor-grade applications with Angular, .NET Core services, and SQL Server, plus Control-M overnight batch orchestration for downstream regulatory reporting. Leading workload migration onto Kubernetes with Azure DevOps, GitLab CI, and SonarQube quality gates.',
    tags: [
      'Angular',
      '.NET Core',
      'C#',
      'SQL Server',
      'Kubernetes',
      'Docker',
      'Control-M',
      'Azure DevOps',
      'GitLab CI',
      'SonarQube',
    ],
    footerItems: [
      'Banking-Grade Apps',
      'Batch Orchestration',
      'Cloud Migration',
      'L3 Engineering',
      'Regulatory Compliance',
    ],
  },
  {
    date: 'Independent Builds',
    iconColor: 'purple',
    iconKey: 'chart',
    title: 'Engineering Tooling & Quantitative Builds',
    description:
      'Focused technical builds outside core delivery: a Python multi-factor equity screener for regional equities with automated portfolio construction and CSV export, plus a reusable Angular testing framework configured for SonarQube coverage gates in TFS pipelines.',
    tags: ['Python', 'Pandas', 'Yahoo Finance API', 'Karma / Jasmine', 'SonarQube', 'PowerShell'],
    footerItems: ['Bursa Stock Screener', 'Angular Test Skill', 'Pipeline Tooling'],
  },
] as const;

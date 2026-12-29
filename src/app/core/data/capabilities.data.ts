import { Capability } from '../models/era.model';

export const CAPABILITIES: readonly Capability[] = [
  {
    label: 'FRONTEND',
    iconColor: 'cyan',
    iconKey: 'monitor',
    title: 'Web Interfaces & Design Systems',
    description:
      'Angular as primary enterprise framework — zoneless, signal-driven components built for testability, WCAG accessibility, and strict CSP compliance. Production React.js experience from transit operations, backed by TypeScript and Karma/Jasmine coverage meeting SonarQube quality gates.',
    tags: ['Angular', 'TypeScript', 'React.js', 'HTML / SCSS', 'Karma / Jasmine', 'RxJS'],
  },
  {
    label: 'BACKEND & APIs',
    iconColor: 'green',
    iconKey: 'database',
    title: 'Distributed Services & Data',
    description:
      '.NET Core for modern service architectures and .NET Framework for long-lived enterprise production workloads. SQL Server stored procedures, execution plan tuning, and relational modeling alongside OpenAPI-documented REST contracts and Node.js services.',
    tags: [
      '.NET Core',
      '.NET Framework',
      'C#',
      'Node.js',
      'SQL Server',
      'REST / OpenAPI',
      'xUnit / NUnit',
    ],
  },
  {
    label: 'CLOUD & INFRA',
    iconColor: 'orange',
    iconKey: 'cloud',
    title: 'Cloud & Runtime Infrastructure',
    description:
      'Container orchestration with Kubernetes and Docker, paired with Windows Server and IIS for hybrid on-premises environments. Experience operating workloads across Microsoft Azure and Google Cloud Platform in regulated enterprise topologies.',
    tags: ['Kubernetes', 'Docker', 'Microsoft Azure', 'Google Cloud', 'Windows Server', 'IIS'],
  },
  {
    label: 'DELIVERY & OPS',
    iconColor: 'purple',
    iconKey: 'settings',
    title: 'CI/CD Pipelines & Operations',
    description:
      'Automated build and release governance in Azure DevOps and GitLab CI, static analysis via SonarQube, and overnight batch orchestration with Control-M. PowerShell and Bash automation supported by documented operational runbooks.',
    tags: [
      'Azure DevOps / TFS',
      'GitLab CI',
      'SonarQube',
      'Control-M',
      'PowerShell',
      'Shell / Bash',
    ],
  },
  {
    label: 'PRACTICE',
    iconColor: 'pink',
    iconKey: 'shield',
    title: 'Architecture & Security Governance',
    description:
      'Pragmatic microservices and event-driven integration secured with OAuth 2.0, OIDC, and JWT. OWASP Top 10 security reviews, strict audit logging, change controls, and segregation of duties tailored to regulated financial systems.',
    tags: [
      'Microservices',
      'Event-Driven',
      'OAuth 2.0 / OIDC',
      'JWT',
      'OWASP Top 10',
      'Agile / Scrum',
    ],
  },
] as const;

import { AboutHighlight, ContactLink, StatItem } from '../models/era.model';

/**
 * Single source of truth for content that appears across multiple components.
 * Edit values here without touching templates.
 */

export const ABOUT_HIGHLIGHTS: readonly AboutHighlight[] = [
  {
    label: 'WHAT I BUILD',
    title: 'Full-Stack Enterprise Systems',
    description:
      'Banking-grade Angular and React frontends backed by .NET Core, C#, and SQL Server services designed for auditability and long-term maintainability.',
  },
  {
    label: 'HOW I DELIVER',
    title: 'Automated Pipelines & Cloud Ops',
    description:
      'Containerized workloads on Kubernetes and Docker, overnight Control-M batch orchestration, and CI/CD quality gates with Azure DevOps, GitLab CI, and SonarQube.',
  },
  {
    label: 'WHAT I AM LOOKING FOR',
    title: 'Senior & Platform Engineering Roles',
    description:
      'Teams where system architecture, production reliability, and clear end-to-end ownership from requirements to running code matter.',
  },
] as const;

export const ENGINEERING_PRINCIPLES: readonly AboutHighlight[] = [
  {
    label: '01 · RELIABILITY',
    title: 'Runbook-First Production',
    description:
      'Design for L3 operability with clear alerts, audit trails, and repeatable recovery.',
  },
  {
    label: '02 · QUALITY',
    title: 'Strict Type & CSP Gates',
    description: 'Enforce zero-any TypeScript, SonarQube coverage, and strict CSP by default.',
  },
  {
    label: '03 · DELIVERY',
    title: 'Automated Pipelines',
    description: 'Replace manual handoffs with declarative YAML CI/CD and containerized builds.',
  },
  {
    label: '04 · OWNERSHIP',
    title: 'Requirements to Production',
    description: 'Partner closely with stakeholders from system design through live deployment.',
  },
] as const;

export const SITE_STATS: readonly StatItem[] = [
  { value: '10', suffix: '+', label: 'Years in Production Engineering' },
  { value: '3', label: 'Domains: Banking · Transit · Enterprise' },
  { value: '5', label: 'Cloud, CI/CD & Scrum Certifications' },
] as const;

export const CONTACT_LINKS: readonly ContactLink[] = [
  {
    position: '01',
    label: 'kn.code.dev@gmail.com',
    href: 'mailto:kn.code.dev@gmail.com',
    copyValue: 'kn.code.dev@gmail.com',
  },
  {
    position: '02',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/gohkhaining',
    external: true,
  },
  {
    position: '03',
    label: 'GitHub',
    href: 'https://github.com/gohkn',
    external: true,
  },
  {
    position: '04',
    label: 'Resume / CV',
    href: '/resume',
    route: '/resume',
  },
] as const;

export const SITE_META = {
  name: 'Khai Ning',
  handle: 'Mr KN',
  displayName: 'Khai Ning (Mr KN)',
  role: 'Senior Full-Stack Engineer',
  tagline: 'Enterprise Web Architecture · Angular · .NET Core · Cloud & Kubernetes',
  availability: 'Available for senior full-stack, fintech & platform engineering roles',
  emailAddress: 'kn.code.dev@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/gohkhaining',
  githubUrl: 'https://github.com/gohkn',
  repoUrl: 'https://github.com/gohkn/mrkn-portfolio',
  yearsExperience: 10,
} as const;

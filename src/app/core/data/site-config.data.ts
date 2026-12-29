import { ContactLink, StatItem } from '../models/era.model';

/**
 * Single source of truth for content that appears across multiple components.
 * Edit values here without touching templates.
 */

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
  location: 'Putra Heights, Selangor, MY',
  availability: 'Available for senior full-stack, fintech & platform engineering roles',
  emailAddress: 'kn.code.dev@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/gohkhaining',
  githubUrl: 'https://github.com/gohkn',
  repoUrl: 'https://github.com/gohkn/mrkn-portfolio',
  yearsExperience: 10,
} as const;

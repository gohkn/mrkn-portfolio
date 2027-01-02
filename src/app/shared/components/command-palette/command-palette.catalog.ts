import { CERTIFICATIONS } from '@core/data/certifications.data';
import { TECHNICAL_NOTES } from '@core/data/notes.data';
import { PROJECTS } from '@core/data/projects.data';
import { SITE_META } from '@core/data/site-config.data';

export interface PaletteItem {
  readonly id: string;
  readonly group: 'NAVIGATION' | 'CASE STUDIES' | 'TECHNICAL NOTES' | 'QUICK ACTIONS';
  readonly label: string;
  readonly hint: string;
  readonly keywords?: string;
  readonly route?: string;
  readonly href?: string;
  readonly action?: 'toggle-theme' | 'copy-email';
}

export interface CliResolution {
  readonly lines?: readonly string[];
  readonly navigate?: string;
  readonly copyEmail?: boolean;
  readonly toggleTheme?: boolean;
  readonly clear?: boolean;
}

export const CLI_HELP_TEXT =
  'Available commands: whoami, stack, projects, notes, certs, email, theme, cv, contact, help, clear';

export const PALETTE_ITEMS: readonly PaletteItem[] = [
  { id: 'nav-home', group: 'NAVIGATION', label: 'Overview', hint: '/', route: '/' },
  {
    id: 'nav-story',
    group: 'NAVIGATION',
    label: 'Experience Timeline',
    hint: '/story',
    route: '/story',
  },
  {
    id: 'nav-projects',
    group: 'NAVIGATION',
    label: 'Selected Work & Case Studies',
    hint: '/projects',
    route: '/projects',
  },
  {
    id: 'nav-capabilities',
    group: 'NAVIGATION',
    label: 'Capabilities & Certifications',
    hint: '/capabilities',
    route: '/capabilities',
  },
  {
    id: 'nav-notes',
    group: 'NAVIGATION',
    label: 'Technical Notes',
    hint: '/notes',
    route: '/notes',
  },
  {
    id: 'nav-resume',
    group: 'NAVIGATION',
    label: 'Resume / CV',
    hint: '/resume',
    route: '/resume',
  },
  { id: 'nav-contact', group: 'NAVIGATION', label: 'Contact', hint: '/contact', route: '/contact' },
  ...PROJECTS.map((project) => ({
    id: `project-${project.id}`,
    group: 'CASE STUDIES' as const,
    label: project.title,
    hint: project.categoryLabel,
    keywords: `${project.period} ${project.tags.join(' ')}`,
    route: `/projects?project=${project.id}`,
  })),
  ...TECHNICAL_NOTES.map((note) => ({
    id: `note-${note.id}`,
    group: 'TECHNICAL NOTES' as const,
    label: note.title,
    hint: note.topic,
    keywords: note.tags.join(' '),
    route: `/notes/${note.id}`,
  })),
  {
    id: 'act-pdf',
    group: 'QUICK ACTIONS',
    label: 'Download Resume PDF',
    hint: 'khai-ning-resume.pdf',
    href: 'khai-ning-resume.pdf',
  },
  {
    id: 'act-vcf',
    group: 'QUICK ACTIONS',
    label: 'Save vCard (.vcf)',
    hint: 'khai-ning.vcf',
    href: 'khai-ning.vcf',
  },
  {
    id: 'act-email',
    group: 'QUICK ACTIONS',
    label: `Copy Email (${SITE_META.emailAddress})`,
    hint: 'CLIPBOARD',
    action: 'copy-email',
  },
  {
    id: 'act-theme',
    group: 'QUICK ACTIONS',
    label: 'Toggle Light / Dark Theme',
    hint: 'THEME',
    action: 'toggle-theme',
  },
] as const;

export function filterPaletteItems(query: string): readonly PaletteItem[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return PALETTE_ITEMS;
  }
  return PALETTE_ITEMS.filter(
    (item) =>
      item.label.toLowerCase().includes(q) ||
      item.hint.toLowerCase().includes(q) ||
      item.group.toLowerCase().includes(q) ||
      (item.keywords?.toLowerCase().includes(q) ?? false)
  );
}

export function resolveCliCommand(rawCommand: string): CliResolution {
  const cmd = rawCommand.trim().toLowerCase();
  switch (cmd) {
    case 'whoami':
      return {
        lines: [
          `${SITE_META.displayName} — ${SITE_META.role}`,
          `${SITE_META.yearsExperience}+ years · Investment Banking, Public-Sector Transit & Enterprise`,
        ],
      };
    case 'stack':
      return {
        lines: [
          'APP: Angular 22 (Zoneless + Signals) · TypeScript 6 · .NET Core · C#',
          'OPS: SQL Server · Kubernetes · Docker · Control-M · Azure DevOps · GitLab CI',
        ],
      };
    case 'projects':
      return { lines: PROJECTS.map((p) => `• ${p.title} (${p.period})`) };
    case 'notes':
      return { lines: TECHNICAL_NOTES.map((n) => `• ${n.title} [${n.readTime}]`) };
    case 'certs':
      return { lines: CERTIFICATIONS.map((c) => `• ${c.name} (${c.date})`) };
    case 'email':
      return { copyEmail: true };
    case 'theme':
      return { toggleTheme: true };
    case 'cv':
      return { navigate: '/resume' };
    case 'contact':
      return { navigate: '/contact' };
    case 'clear':
      return { clear: true };
    case 'help':
    case '':
      return { lines: [CLI_HELP_TEXT] };
    default:
      return { lines: [`Unknown command "${cmd}". ${CLI_HELP_TEXT}`] };
  }
}

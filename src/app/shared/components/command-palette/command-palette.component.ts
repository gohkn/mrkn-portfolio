import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';

import { CERTIFICATIONS } from '@core/data/certifications.data';
import { TECHNICAL_NOTES } from '@core/data/notes.data';
import { PROJECTS } from '@core/data/projects.data';
import { SITE_META } from '@core/data/site-config.data';
import { ClipboardService } from '@core/services/clipboard.service';
import { ThemeService } from '@core/services/theme.service';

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

const CLI_HELP_TEXT =
  'Available commands: whoami, stack, projects, notes, certs, email, theme, cv, contact, help, clear';

const PALETTE_ITEMS: readonly PaletteItem[] = [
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

@Component({
  selector: 'app-command-palette',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './command-palette.component.html',
  styleUrl: './command-palette.component.scss',
})
export class CommandPaletteComponent {
  private readonly router = inject(Router);
  private readonly theme = inject(ThemeService);
  private readonly clipboard = inject(ClipboardService);
  private readonly document = inject(DOCUMENT);
  private readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');
  private previousFocus: HTMLElement | null = null;

  readonly isOpen = input.required<boolean>();
  readonly closed = output<void>();

  readonly query = signal('');
  readonly selectedIndex = signal(0);
  readonly cliOutput = signal<readonly string[] | null>(null);
  readonly isCliMode = computed(() => this.query().trim().startsWith('>'));

  readonly filteredItems = computed(() => {
    const q = this.query().trim().toLowerCase();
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
  });

  constructor() {
    effect(() => {
      if (this.isOpen()) {
        const active = this.document.activeElement;
        if (active instanceof HTMLElement) {
          this.previousFocus = active;
        }
        this.selectedIndex.set(0);
        setTimeout(() => this.searchInput()?.nativeElement.focus(), 0);
      }
    });
  }

  toggleCliMode(): void {
    if (this.isCliMode()) {
      this.query.set('');
      this.cliOutput.set(null);
    } else {
      this.query.set('> ');
      this.cliOutput.set([
        'KN-CLI v1.1 // Type a command and press Enter:',
        'whoami · stack · projects · notes · certs · email · theme · cv · contact · help · clear',
      ]);
    }
    setTimeout(() => this.searchInput()?.nativeElement.focus(), 0);
  }

  onSearch(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.query.set(target?.value ?? '');
    this.selectedIndex.set(0);
  }

  async onInputKeydown(event: KeyboardEvent): Promise<void> {
    if (this.isCliMode()) {
      if (event.key === 'Enter') {
        event.preventDefault();
        await this.executeCliCommand(this.query().trim().slice(1).trim().toLowerCase());
      }
      return;
    }

    const items = this.filteredItems();
    if (items.length === 0) {
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.selectedIndex.update((i) => (i + 1) % items.length);
      this.scrollSelectedIntoView();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.selectedIndex.update((i) => (i - 1 + items.length) % items.length);
      this.scrollSelectedIntoView();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = items[this.selectedIndex()];
      if (target) {
        await this.runItem(target);
      }
    }
  }

  close(): void {
    this.query.set('');
    this.selectedIndex.set(0);
    this.cliOutput.set(null);
    this.closed.emit();
    if (this.previousFocus?.isConnected) {
      this.previousFocus.focus();
    }
    this.previousFocus = null;
  }

  async runItem(item: PaletteItem): Promise<void> {
    if (item.route) {
      await this.router.navigateByUrl(item.route);
    } else if (item.href) {
      this.document.defaultView?.open(item.href, '_blank', 'noopener,noreferrer');
    } else if (item.action === 'toggle-theme') {
      this.theme.toggle();
    } else if (item.action === 'copy-email') {
      await this.clipboard.copy(
        SITE_META.emailAddress,
        `Copied ${SITE_META.emailAddress} to clipboard.`,
        `Email: ${SITE_META.emailAddress}`,
        2500
      );
    }
    this.close();
  }

  private scrollSelectedIntoView(): void {
    setTimeout(() => {
      this.document.querySelector('.palette-item.selected')?.scrollIntoView({ block: 'nearest' });
    }, 0);
  }

  private async executeCliCommand(cmd: string): Promise<void> {
    switch (cmd) {
      case 'whoami':
        this.cliOutput.set([
          `${SITE_META.displayName} — ${SITE_META.role}`,
          `${SITE_META.yearsExperience}+ years · Investment Banking, Public-Sector Transit & Enterprise`,
        ]);
        break;
      case 'stack':
        this.cliOutput.set([
          'APP: Angular 22 (Zoneless + Signals) · TypeScript 6 · .NET Core · C#',
          'OPS: SQL Server · Kubernetes · Docker · Control-M · Azure DevOps · GitLab CI',
        ]);
        break;
      case 'projects':
        this.cliOutput.set(PROJECTS.map((p) => `• ${p.title} (${p.period})`));
        break;
      case 'notes':
        this.cliOutput.set(TECHNICAL_NOTES.map((n) => `• ${n.title} [${n.readTime}]`));
        break;
      case 'certs':
        this.cliOutput.set(CERTIFICATIONS.map((c) => `• ${c.name} (${c.date})`));
        break;
      case 'email': {
        const ok = await this.clipboard.copy(
          SITE_META.emailAddress,
          `Copied ${SITE_META.emailAddress} to clipboard.`,
          `Email: ${SITE_META.emailAddress}`,
          2500
        );
        this.cliOutput.set([
          ok
            ? `Copied ${SITE_META.emailAddress} to clipboard.`
            : `Email: ${SITE_META.emailAddress}`,
        ]);
        break;
      }
      case 'theme':
        this.theme.toggle();
        this.cliOutput.set([`Theme switched to ${this.theme.theme().toUpperCase()} mode.`]);
        break;
      case 'cv':
        await this.router.navigateByUrl('/resume');
        this.close();
        break;
      case 'contact':
        await this.router.navigateByUrl('/contact');
        this.close();
        break;
      case 'clear':
        this.query.set('');
        this.cliOutput.set(null);
        break;
      case 'help':
      case '':
        this.cliOutput.set([CLI_HELP_TEXT]);
        break;
      default:
        this.cliOutput.set([`Unknown command "${cmd}". ${CLI_HELP_TEXT}`]);
    }
  }
}

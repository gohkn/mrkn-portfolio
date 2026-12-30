import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';

import { TECHNICAL_NOTES } from '@core/data/notes.data';
import { SITE_META } from '@core/data/site-config.data';
import { ThemeService } from '@core/services/theme.service';

export interface PaletteItem {
  readonly id: string;
  readonly group: 'NAVIGATION' | 'TECHNICAL NOTES' | 'QUICK ACTIONS';
  readonly label: string;
  readonly hint: string;
  readonly route?: string;
  readonly href?: string;
  readonly action?: 'toggle-theme' | 'copy-email';
}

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
  ...TECHNICAL_NOTES.map((note) => ({
    id: `note-${note.id}`,
    group: 'TECHNICAL NOTES' as const,
    label: note.title,
    hint: note.topic,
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
  private readonly document = inject(DOCUMENT);

  readonly isOpen = input.required<boolean>();
  readonly closed = output<void>();

  readonly query = signal('');
  readonly filteredItems = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) {
      return PALETTE_ITEMS;
    }
    return PALETTE_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  });

  onSearch(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.query.set(target?.value ?? '');
  }

  close(): void {
    this.query.set('');
    this.closed.emit();
  }

  async runItem(item: PaletteItem): Promise<void> {
    if (item.route) {
      await this.router.navigateByUrl(item.route);
    } else if (item.href) {
      this.document.defaultView?.open(item.href, '_blank', 'noopener,noreferrer');
    } else if (item.action === 'toggle-theme') {
      this.theme.toggle();
    } else if (item.action === 'copy-email') {
      await this.document.defaultView?.navigator.clipboard?.writeText(SITE_META.emailAddress);
    }
    this.close();
  }
}

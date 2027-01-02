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

import { SITE_META } from '@core/data/site-config.data';
import { ClipboardService } from '@core/services/clipboard.service';
import { ThemeService } from '@core/services/theme.service';
import { PaletteItem, filterPaletteItems, resolveCliCommand } from './command-palette.catalog';

export type { PaletteItem } from './command-palette.catalog';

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
  readonly filteredItems = computed(() => filterPaletteItems(this.query()));
  readonly activeDescendantId = computed(() => {
    if (this.isCliMode()) {
      return null;
    }
    const active = this.filteredItems()[this.selectedIndex()];
    return active ? `cmd-opt-${active.id}` : null;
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
        await this.executeCliCommand(this.query().trim().slice(1));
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

  private async executeCliCommand(rawCommand: string): Promise<void> {
    const result = resolveCliCommand(rawCommand);
    if (result.clear) {
      this.query.set('');
      this.cliOutput.set(null);
      return;
    }
    if (result.navigate) {
      await this.router.navigateByUrl(result.navigate);
      this.close();
      return;
    }
    if (result.toggleTheme) {
      this.theme.toggle();
      this.cliOutput.set([`Theme switched to ${this.theme.theme().toUpperCase()} mode.`]);
      return;
    }
    if (result.copyEmail) {
      const ok = await this.clipboard.copy(
        SITE_META.emailAddress,
        `Copied ${SITE_META.emailAddress} to clipboard.`,
        `Email: ${SITE_META.emailAddress}`,
        2500
      );
      this.cliOutput.set([
        ok ? `Copied ${SITE_META.emailAddress} to clipboard.` : `Email: ${SITE_META.emailAddress}`,
      ]);
      return;
    }
    if (result.lines) {
      this.cliOutput.set(result.lines);
    }
  }
}

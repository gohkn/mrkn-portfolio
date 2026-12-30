import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

import { SITE_META } from '@core/data/site-config.data';
import { BottomNavComponent } from '@shared/components/bottom-nav/bottom-nav.component';
import { CommandPaletteComponent } from '@shared/components/command-palette/command-palette.component';
import { HeaderComponent } from '@shared/components/header/header.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, HeaderComponent, BottomNavComponent, CommandPaletteComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown)': 'onKeydown($event)',
  },
  template: `
    <a href="#main-content" class="skip-link no-print" (click)="focusMain($event)">
      Skip to content
    </a>
    <app-header class="no-print" (openPalette)="paletteOpen.set(true)" />
    <main id="main-content" tabindex="-1" class="container">
      <router-outlet />
    </main>
    <footer class="site-footer container no-print">
      <div class="footer-meta mono">{{ meta.displayName }} · {{ meta.role }}</div>
      <div class="footer-links mono">
        <a [href]="'mailto:' + meta.emailAddress">{{ meta.emailAddress }}</a>
        <a routerLink="/notes">Notes</a>
        <a routerLink="/resume">Resume</a>
        <a [href]="meta.repoUrl" target="_blank" rel="noopener noreferrer">Source ↗</a>
      </div>
    </footer>
    <app-bottom-nav class="no-print" />
    <app-command-palette [isOpen]="paletteOpen()" (closed)="paletteOpen.set(false)" />
  `,
  styles: [
    `
      .site-footer {
        margin-top: 24px;
        padding-top: 24px;
        border-top: 1px solid var(--card-border);
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
        font-size: 12px;
        color: var(--ink-mute);
      }

      .footer-links {
        display: flex;
        flex-wrap: wrap;
        gap: 18px;

        a {
          color: var(--ink-soft);
          text-decoration: none;

          &:hover {
            color: var(--accent-deep);
            text-decoration: underline;
          }
        }
      }
    `,
  ],
})
export class AppComponent {
  private readonly document = inject(DOCUMENT);
  protected readonly meta = SITE_META;
  protected readonly paletteOpen = signal(false);

  onKeydown(event: KeyboardEvent): void {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.paletteOpen.update((open) => !open);
    } else if (event.key === 'Escape' && this.paletteOpen()) {
      this.paletteOpen.set(false);
    }
  }

  focusMain(event: Event): void {
    event.preventDefault();
    const main = this.document.getElementById('main-content');
    main?.focus();
  }
}

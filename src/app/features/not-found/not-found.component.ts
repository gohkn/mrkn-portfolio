import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="not-found page-enter">
      <div class="nf-card">
        <div class="nf-kicker mono">KN-LINK // 404 ROUTE NOT FOUND</div>
        <h1>This page isn&apos;t on the route map.</h1>
        <p class="nf-sub">
          The link may be outdated or mistyped. Jump back to the overview, browse selected work, or
          press <kbd class="mono">⌘K</kbd> / <kbd class="mono">Ctrl+K</kbd> to search anywhere.
        </p>
        <div class="nf-actions">
          <a routerLink="/" mat-flat-button color="primary">Return Home →</a>
          <a routerLink="/projects" mat-stroked-button>Selected Work</a>
          <a routerLink="/resume" mat-stroked-button>Resume / CV</a>
          <a routerLink="/contact" mat-stroked-button>Contact</a>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .not-found {
        padding: 40px 0 64px;
      }
      .nf-card {
        background: var(--card);
        border: 1px solid var(--card-border);
        border-bottom-width: 3px;
        border-radius: 14px;
        padding: 36px 32px;
        box-shadow: var(--card-shadow);
        max-width: 640px;
      }
      .nf-kicker {
        font-size: 11px;
        letter-spacing: 0.14em;
        color: var(--accent-deep);
        margin-bottom: 12px;
      }
      h1 {
        font-size: clamp(26px, 3.6vw, 36px);
        font-weight: 700;
        letter-spacing: -0.02em;
        line-height: 1.15;
        margin-bottom: 14px;
      }
      .nf-sub {
        font-size: 15px;
        line-height: 1.65;
        color: var(--ink-soft);
        margin-bottom: 24px;
      }
      .nf-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
    `,
  ],
})
export class NotFoundComponent {}

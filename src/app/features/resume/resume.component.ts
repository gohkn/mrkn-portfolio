import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';

import { CAPABILITIES } from '@core/data/capabilities.data';
import { CERTIFICATIONS } from '@core/data/certifications.data';
import { ERAS } from '@core/data/eras.data';
import { SITE_META } from '@core/data/site-config.data';
import { IconComponent } from '@shared/components/era-card/icon.component';

const COPY_FEEDBACK_MS = 2500;

@Component({
  selector: 'app-resume',
  imports: [RouterLink, MatButtonModule, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.scss',
})
export class ResumeComponent {
  private readonly document = inject(DOCUMENT);
  private readonly snackBar = inject(MatSnackBar);
  private readonly destroyRef = inject(DestroyRef);
  private copyTimerId: ReturnType<typeof setTimeout> | null = null;

  protected readonly meta = SITE_META;
  protected readonly eras = ERAS;
  protected readonly capabilities = CAPABILITIES;
  protected readonly certifications = CERTIFICATIONS;
  protected readonly copied = signal(false);

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.copyTimerId !== null) {
        clearTimeout(this.copyTimerId);
      }
    });
  }

  printResume(): void {
    this.document.defaultView?.print();
  }

  async copySummary(): Promise<void> {
    const summaryText = [
      `${this.meta.displayName} — ${this.meta.role}`,
      `${this.meta.location} | ${this.meta.tagline}`,
      '',
      ...this.eras.map((era) => `${era.date}: ${era.title} — ${era.description}`),
    ].join('\n');

    const clipboard = this.document.defaultView?.navigator.clipboard;
    if (!clipboard) {
      this.snackBar.open('Clipboard unavailable in this browser.', 'OK', { duration: 3000 });
      return;
    }

    try {
      await clipboard.writeText(summaryText);
      this.copied.set(true);
      this.snackBar.open('Resume summary copied to clipboard.', 'OK', { duration: 3000 });
      if (this.copyTimerId !== null) {
        clearTimeout(this.copyTimerId);
      }
      this.copyTimerId = setTimeout(() => {
        this.copied.set(false);
        this.copyTimerId = null;
      }, COPY_FEEDBACK_MS);
    } catch {
      this.snackBar.open('Could not copy automatically — use Print / Save PDF.', 'OK', {
        duration: 3000,
      });
    }
  }
}

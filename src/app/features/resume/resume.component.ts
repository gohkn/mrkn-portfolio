import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

import { CAPABILITIES } from '@core/data/capabilities.data';
import { CERTIFICATIONS } from '@core/data/certifications.data';
import { ERAS } from '@core/data/eras.data';
import { SITE_META } from '@core/data/site-config.data';
import { ClipboardService } from '@core/services/clipboard.service';
import { createTimedFlag } from '@core/utils/timed-flag';
import { IconComponent } from '@shared/components/icon/icon.component';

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
  private readonly clipboard = inject(ClipboardService);
  private readonly copiedFlag = createTimedFlag(COPY_FEEDBACK_MS);

  protected readonly meta = SITE_META;
  protected readonly eras = ERAS;
  protected readonly capabilities = CAPABILITIES;
  protected readonly certifications = CERTIFICATIONS;
  protected readonly copied = this.copiedFlag.active;

  printResume(): void {
    this.document.defaultView?.print();
  }

  async copySummary(): Promise<void> {
    const summaryText = [
      `${this.meta.displayName} — ${this.meta.role}`,
      this.meta.tagline,
      '',
      ...this.eras.map((era) => `${era.date}: ${era.title} — ${era.description}`),
    ].join('\n');

    const ok = await this.clipboard.copy(
      summaryText,
      'Resume summary copied to clipboard.',
      'Could not copy automatically — use Print / Save PDF.'
    );
    if (ok) {
      this.copiedFlag.trigger();
    }
  }
}

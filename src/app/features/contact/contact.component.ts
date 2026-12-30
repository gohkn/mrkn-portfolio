import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';

import { CONTACT_LINKS, SITE_META } from '@core/data/site-config.data';
import { IconComponent } from '@shared/components/era-card/icon.component';

type InquiryTopic = 'Role Inquiry' | 'Architecture Review' | 'Platform / Cloud' | 'General Inquiry';

const TOPICS: readonly InquiryTopic[] = [
  'Role Inquiry',
  'Architecture Review',
  'Platform / Cloud',
  'General Inquiry',
] as const;

const SNACKBAR_DURATION_MS = 4000;
const COPY_FEEDBACK_MS = 2200;
const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 2000;

@Component({
  selector: 'app-contact',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    IconComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private copyTimerId: ReturnType<typeof setTimeout> | null = null;

  protected readonly topics = TOPICS;
  protected readonly contactLinks = CONTACT_LINKS;
  protected readonly meta = SITE_META;
  protected readonly activeTopic = signal<InquiryTopic>('Role Inquiry');
  protected readonly copiedEmail = signal(false);
  protected readonly copiedPitch = signal(false);

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.copyTimerId !== null) {
        clearTimeout(this.copyTimerId);
      }
    });
  }

  protected readonly form = this.fb.nonNullable.group({
    name: [
      '',
      [
        Validators.required,
        Validators.minLength(MIN_NAME_LENGTH),
        Validators.maxLength(MAX_NAME_LENGTH),
      ],
    ],
    email: ['', [Validators.email, Validators.maxLength(MAX_EMAIL_LENGTH)]],
    message: [
      '',
      [
        Validators.required,
        Validators.minLength(MIN_MESSAGE_LENGTH),
        Validators.maxLength(MAX_MESSAGE_LENGTH),
      ],
    ],
  });

  selectTopic(topic: InquiryTopic): void {
    this.activeTopic.set(topic);
  }

  buildMailtoHref(): string {
    const raw = this.form.getRawValue();
    // Strip CR/LF from header fields to prevent mailto header injection (CWE-93).
    const safeName = this.sanitizeHeaderText(raw.name) || 'Portfolio Inquiry';
    const safeEmail = this.sanitizeHeaderText(raw.email);
    const subject = `[${this.activeTopic()}] From ${safeName}`;
    const bodyLines = [
      raw.message.trim() || `Hello ${this.meta.name},`,
      '',
      raw.name.trim() ? `Name: ${safeName}` : '',
      safeEmail ? `Reply-to: ${safeEmail}` : '',
    ]
      .filter((line, index, arr) => line !== '' || (index > 0 && arr[index - 1] !== ''))
      .join('\n');

    return `mailto:${this.meta.emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
  }

  async copyEmail(): Promise<void> {
    const clipboard = this.document.defaultView?.navigator.clipboard;
    if (!clipboard) {
      this.snackBar.open(`Email: ${this.meta.emailAddress}`, 'OK', {
        duration: SNACKBAR_DURATION_MS,
      });
      return;
    }

    try {
      await clipboard.writeText(this.meta.emailAddress);
      this.copiedEmail.set(true);
      this.snackBar.open(`Copied ${this.meta.emailAddress} to clipboard.`, 'OK', {
        duration: SNACKBAR_DURATION_MS,
      });
      if (this.copyTimerId !== null) {
        clearTimeout(this.copyTimerId);
      }
      this.copyTimerId = setTimeout(() => {
        this.copiedEmail.set(false);
        this.copyTimerId = null;
      }, COPY_FEEDBACK_MS);
    } catch {
      this.snackBar.open(`Email: ${this.meta.emailAddress}`, 'OK', {
        duration: SNACKBAR_DURATION_MS,
      });
    }
  }

  async copyPitch(): Promise<void> {
    const pitch = [
      `${this.meta.displayName} — ${this.meta.role} (${this.meta.yearsExperience}+ years)`,
      this.meta.tagline,
      `Portfolio: https://gohkn.github.io/mrkn-portfolio/ | Resume PDF: https://gohkn.github.io/mrkn-portfolio/khai-ning-resume.pdf`,
      `Email: ${this.meta.emailAddress} | LinkedIn: ${this.meta.linkedinUrl} | GitHub: ${this.meta.githubUrl}`,
    ].join('\n');

    const clipboard = this.document.defaultView?.navigator.clipboard;
    if (!clipboard) {
      this.snackBar.open('Clipboard unavailable in this browser.', 'OK', {
        duration: SNACKBAR_DURATION_MS,
      });
      return;
    }

    try {
      await clipboard.writeText(pitch);
      this.copiedPitch.set(true);
      this.snackBar.open('Hiring-manager summary copied to clipboard.', 'OK', {
        duration: SNACKBAR_DURATION_MS,
      });
      setTimeout(() => this.copiedPitch.set(false), COPY_FEEDBACK_MS);
    } catch {
      this.snackBar.open('Could not copy automatically.', 'OK', {
        duration: SNACKBAR_DURATION_MS,
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.snackBar.open('Please complete the required fields.', 'OK', {
        duration: SNACKBAR_DURATION_MS,
      });
      return;
    }

    this.snackBar.open(
      `Inquiry prepared (${this.activeTopic()}) — select "Open Email App" to send via your mail client.`,
      'OK',
      { duration: SNACKBAR_DURATION_MS }
    );
  }

  private sanitizeHeaderText(value: string): string {
    return value.replace(/[\r\n]+/g, ' ').trim();
  }
}

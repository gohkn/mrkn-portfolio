import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

const DEFAULT_DURATION_MS = 3000;

@Injectable({ providedIn: 'root' })
export class ClipboardService {
  private readonly document = inject(DOCUMENT);
  private readonly snackBar = inject(MatSnackBar);

  async copy(
    text: string,
    successMessage: string,
    fallbackMessage = 'Could not copy automatically.',
    durationMs = DEFAULT_DURATION_MS
  ): Promise<boolean> {
    const clipboard = this.document.defaultView?.navigator.clipboard;
    if (!clipboard) {
      this.snackBar.open(fallbackMessage, 'OK', { duration: durationMs });
      return false;
    }

    try {
      await clipboard.writeText(text);
      this.snackBar.open(successMessage, 'OK', { duration: durationMs });
      return true;
    } catch {
      this.snackBar.open(fallbackMessage, 'OK', { duration: durationMs });
      return false;
    }
  }
}

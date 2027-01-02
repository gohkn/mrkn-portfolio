import { DOCUMENT } from '@angular/common';
import { DestroyRef, Injectable, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SwUpdate, VersionReadyEvent } from '@angular/service-worker';
import { filter } from 'rxjs';

const UPDATE_TOAST_DURATION_MS = 10000;

@Injectable({ providedIn: 'root' })
export class SwUpdateService {
  private readonly swUpdate = inject(SwUpdate, { optional: true });
  private readonly snackBar = inject(MatSnackBar);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private initialized = false;

  init(): void {
    if (this.initialized || !this.swUpdate?.isEnabled) {
      return;
    }
    this.initialized = true;
    this.swUpdate.versionUpdates
      .pipe(
        filter((event): event is VersionReadyEvent => event.type === 'VERSION_READY'),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        const snackRef = this.snackBar.open('A new portfolio build is ready.', 'Reload', {
          duration: UPDATE_TOAST_DURATION_MS,
        });
        snackRef
          .onAction()
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe(() => {
            void this.applyUpdate();
          });
      });
  }

  async applyUpdate(): Promise<void> {
    try {
      await this.swUpdate?.activateUpdate();
    } catch {
      // Proceed with reload even if activation already completed in another tab.
    }
    this.reloadPage();
  }

  reloadPage(): void {
    this.document.defaultView?.location.reload();
  }
}

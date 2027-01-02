import { DestroyRef, Signal, inject, signal } from '@angular/core';

export interface TimedFlag {
  readonly active: Signal<boolean>;
  trigger(): void;
  reset(): void;
}

/**
 * Signal-backed boolean flag that automatically resets after `durationMs`
 * and cleans up pending timeouts when the enclosing injection context destroys.
 */
export function createTimedFlag(durationMs: number): TimedFlag {
  const destroyRef = inject(DestroyRef);
  const active = signal(false);
  let timerId: ReturnType<typeof setTimeout> | null = null;

  const clearPendingTimer = (): void => {
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
  };

  destroyRef.onDestroy(clearPendingTimer);

  return {
    active: active.asReadonly(),
    trigger: (): void => {
      active.set(true);
      clearPendingTimer();
      timerId = setTimeout(() => {
        active.set(false);
        timerId = null;
      }, durationMs);
    },
    reset: (): void => {
      clearPendingTimer();
      active.set(false);
    },
  };
}

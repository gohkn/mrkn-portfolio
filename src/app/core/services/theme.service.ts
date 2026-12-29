import { DOCUMENT } from '@angular/common';
import { computed, inject, Injectable, signal } from '@angular/core';
import { ThemeMode } from '../models/era.model';

const STORAGE_KEY = 'mrkn-theme';
const LIGHT_THEME_COLOR = '#4cc9e0';
const DARK_THEME_COLOR = '#121417';

/**
 * Signal-based Light/Dark theme controller.
 * Initializes via `provideAppInitializer` without inline `<script>` tags so strict CSP stays intact.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  private readonly _theme = signal<ThemeMode>('light');
  readonly theme = this._theme.asReadonly();
  readonly isDark = computed(() => this._theme() === 'dark');

  init(): void {
    const resolved = this.readSavedTheme() ?? this.readSystemPreference();
    this.applyTheme(resolved, false);
  }

  setTheme(mode: ThemeMode): void {
    this.applyTheme(mode, true);
  }

  toggle(): void {
    this.setTheme(this._theme() === 'dark' ? 'light' : 'dark');
  }

  private applyTheme(mode: ThemeMode, persist: boolean): void {
    this._theme.set(mode);
    const root = this.document.documentElement;
    root.dataset['theme'] = mode;
    root.style.colorScheme = mode;

    const meta = this.document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', mode === 'dark' ? DARK_THEME_COLOR : LIGHT_THEME_COLOR);
    }

    if (persist) {
      this.writeSavedTheme(mode);
    }
  }

  private readSavedTheme(): ThemeMode | null {
    try {
      const stored = this.document.defaultView?.localStorage.getItem(STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') {
        return stored;
      }
    } catch {
      return null;
    }
    return null;
  }

  private writeSavedTheme(mode: ThemeMode): void {
    try {
      this.document.defaultView?.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Storage may be unavailable in restricted contexts; theme still works in-memory.
    }
  }

  private readSystemPreference(): ThemeMode {
    const win = this.document.defaultView;
    if (win && typeof win.matchMedia === 'function') {
      return win.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  }
}

import { DOCUMENT } from '@angular/common';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;
  let doc: Document;

  beforeEach(() => {
    localStorage.removeItem('mrkn-theme');
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()],
    });
    service = TestBed.inject(ThemeService);
    doc = TestBed.inject(DOCUMENT);
    delete doc.documentElement.dataset['theme'];
  });

  afterEach(() => {
    localStorage.removeItem('mrkn-theme');
    delete doc.documentElement.dataset['theme'];
    doc.documentElement.style.colorScheme = '';
  });

  it('should default to light when no preference is stored', () => {
    spyOn(window, 'matchMedia').and.returnValue({ matches: false } as MediaQueryList);
    service.init();
    expect(service.theme()).toBe('light');
    expect(service.isDark()).toBe(false);
    expect(doc.documentElement.dataset['theme']).toBe('light');
  });

  it('should honor stored dark theme preference', () => {
    localStorage.setItem('mrkn-theme', 'dark');
    service.init();
    expect(service.theme()).toBe('dark');
    expect(service.isDark()).toBe(true);
    expect(doc.documentElement.dataset['theme']).toBe('dark');
  });

  it('should toggle between light and dark and persist selection', () => {
    service.setTheme('light');
    service.toggle();
    expect(service.theme()).toBe('dark');
    expect(localStorage.getItem('mrkn-theme')).toBe('dark');

    service.toggle();
    expect(service.theme()).toBe('light');
    expect(localStorage.getItem('mrkn-theme')).toBe('light');
  });
});

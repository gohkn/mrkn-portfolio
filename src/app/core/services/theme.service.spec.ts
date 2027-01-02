import { DOCUMENT } from '@angular/common';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;
  let doc: Document;
  let themeMeta: HTMLMetaElement;

  beforeEach(() => {
    localStorage.removeItem('mrkn-theme');
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()],
    });
    service = TestBed.inject(ThemeService);
    doc = TestBed.inject(DOCUMENT);
    delete doc.documentElement.dataset['theme'];
    themeMeta = doc.createElement('meta');
    themeMeta.setAttribute('name', 'theme-color');
    doc.head.appendChild(themeMeta);
  });

  afterEach(() => {
    localStorage.removeItem('mrkn-theme');
    delete doc.documentElement.dataset['theme'];
    doc.documentElement.style.colorScheme = '';
    themeMeta.remove();
  });

  it('should default to light when no preference is stored', () => {
    spyOn(window, 'matchMedia').and.returnValue({ matches: false } as MediaQueryList);
    service.init();
    expect(service.theme()).toBe('light');
    expect(service.isDark()).toBe(false);
    expect(doc.documentElement.dataset['theme']).toBe('light');
    expect(themeMeta.getAttribute('content')).toBe('#0e7490');
  });

  it('should honor stored dark theme preference', () => {
    localStorage.setItem('mrkn-theme', 'dark');
    service.init();
    expect(service.theme()).toBe('dark');
    expect(service.isDark()).toBe(true);
    expect(doc.documentElement.dataset['theme']).toBe('dark');
    expect(themeMeta.getAttribute('content')).toBe('#0b0f17');
  });

  it('should toggle between light and dark and persist selection', () => {
    service.setTheme('light');
    service.toggle();
    expect(service.theme()).toBe('dark');
    expect(localStorage.getItem('mrkn-theme')).toBe('dark');
    expect(themeMeta.getAttribute('content')).toBe('#0b0f17');

    service.toggle();
    expect(service.theme()).toBe('light');
    expect(localStorage.getItem('mrkn-theme')).toBe('light');
    expect(themeMeta.getAttribute('content')).toBe('#0e7490');
  });
});

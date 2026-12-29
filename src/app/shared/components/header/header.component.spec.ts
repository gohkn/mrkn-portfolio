import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideZonelessChangeDetection } from '@angular/core';

import { HeaderComponent } from './header.component';
import { ThemeService } from '@core/services/theme.service';

describe('HeaderComponent', () => {
  beforeEach(async () => {
    localStorage.removeItem('mrkn-theme');
    await TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.removeItem('mrkn-theme');
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(HeaderComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render brand name and KN monogram', () => {
    const fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('KN');
    expect(text).toContain('Khai Ning');
  });

  it('should render primary desktop navigation links', () => {
    const fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();
    const links = (fixture.nativeElement as HTMLElement).querySelectorAll('.desktop-link');
    expect(links.length).toBe(6);
  });

  it('should toggle theme when theme button is clicked', () => {
    const fixture = TestBed.createComponent(HeaderComponent);
    const themeService = TestBed.inject(ThemeService);
    themeService.setTheme('light');
    fixture.detectChanges();

    const button = (fixture.nativeElement as HTMLElement).querySelector(
      '.theme-btn'
    ) as HTMLButtonElement | null;
    expect(button).toBeTruthy();
    button?.click();
    fixture.detectChanges();

    expect(themeService.theme()).toBe('dark');
  });
});

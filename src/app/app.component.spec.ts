import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideZonelessChangeDetection } from '@angular/core';

import { AppComponent } from './app.component';
import { routes } from './app.routes';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideZonelessChangeDetection(), provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render header and bottom nav', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-header')).toBeTruthy();
    expect(compiled.querySelector('app-bottom-nav')).toBeTruthy();
  });

  it('should render footer with Khai Ning identity and email link', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const footer = (fixture.nativeElement as HTMLElement).querySelector('.site-footer');
    expect(footer?.textContent).toContain('Khai Ning (Mr KN)');
    expect(footer?.textContent).toContain('kn.code.dev@gmail.com');
  });

  it('should focus main content when skip link is activated', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const main = (fixture.nativeElement as HTMLElement).querySelector(
      '#main-content'
    ) as HTMLElement;
    const focusSpy = spyOn(main, 'focus');
    const event = new MouseEvent('click');
    fixture.componentInstance.focusMain(event);
    expect(focusSpy).toHaveBeenCalled();
  });
});

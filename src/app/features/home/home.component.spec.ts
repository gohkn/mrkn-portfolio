import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter } from '@angular/router';

import { ClipboardService } from '@core/services/clipboard.service';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideZonelessChangeDetection(), provideRouter([]), provideAnimationsAsync()],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the hero headline', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const h1 = (fixture.nativeElement as HTMLElement).querySelector('h1');
    expect(h1?.textContent).toContain('banking-grade');
  });

  it('should render one card per stat', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('.stat-card');
    expect(cards.length).toBe(3);
  });

  it('should render About Me highlights by default, switch to How I Work and Role Fit, and copy brief', async () => {
    const clipboard = TestBed.inject(ClipboardService);
    const copySpy = spyOn(clipboard, 'copy').and.resolveTo(true);

    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.about-grid .about-card').length).toBe(3);
    expect(el.querySelector('.latest-note-bar')).toBeTruthy();
    expect(el.textContent).toContain('Contact Me');

    fixture.componentInstance.setMode('principles');
    fixture.detectChanges();
    expect(el.querySelectorAll('.principles-grid .about-card').length).toBe(4);

    fixture.componentInstance.setMode('role-fit');
    fixture.detectChanges();
    expect(el.querySelector('.role-fit-panel')).toBeTruthy();
    expect(el.textContent).toContain('Trading-Floor');

    fixture.componentInstance.selectRoleFit('platform');
    fixture.detectChanges();
    expect(el.textContent).toContain('Kubernetes Migration');

    await fixture.componentInstance.copyRoleBrief();
    fixture.detectChanges();
    expect(copySpy).toHaveBeenCalled();
    expect(el.textContent).toContain('Brief Copied');
  });
});

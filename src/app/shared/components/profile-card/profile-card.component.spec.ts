import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CERTIFICATIONS } from '@core/data/certifications.data';
import { ProfileCardComponent } from './profile-card.component';

describe('ProfileCardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileCardComponent],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ProfileCardComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display Khai Ning (Mr KN) and core stack rows', () => {
    const fixture = TestBed.createComponent(ProfileCardComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Khai Ning (Mr KN)');
    expect(el.querySelector('.lcd-bar')?.textContent).toContain('KN-LINK // READY');
    expect(el.querySelector('.status-led')).toBeTruthy();
    const sprite = el.querySelector('img.pixel-sprite') as HTMLImageElement | null;
    expect(sprite).toBeTruthy();
    expect(sprite?.getAttribute('src')).toBe('kn-character.png');
    expect(sprite?.getAttribute('alt')).toContain('Khai Ning');
    expect(el.querySelector('.profile-badge')?.textContent?.trim()).toBe('KN');
    expect(el.querySelectorAll('.matrix-row').length).toBe(3);
    expect(el.querySelectorAll('.cert-item').length).toBe(CERTIFICATIONS.length);
    expect(el.textContent).not.toContain('Malaysia');

    const statusBtn = el.querySelector('.lcd-status') as HTMLButtonElement | null;
    const spriteBtn = el.querySelector('.sprite-btn') as HTMLButtonElement | null;
    expect(el.querySelector('.lcd-telemetry')?.textContent).toContain('EXP: 10+ YRS');

    statusBtn?.click();
    fixture.detectChanges();
    expect(statusBtn?.textContent).toContain('KN-LINK // ANGULAR 22');
    expect(sprite?.getAttribute('src')).toBe('kn-character-angular.png');
    expect(el.querySelector('.lcd-telemetry')?.textContent).toContain('ZONELESS');

    spriteBtn?.click();
    fixture.detectChanges();
    expect(statusBtn?.textContent).toContain('KN-LINK // .NET + K8S');
    expect(sprite?.getAttribute('src')).toBe('kn-character-ops.png');

    spriteBtn?.click();
    fixture.detectChanges();
    expect(statusBtn?.textContent).toContain('KN-LINK // OPEN TO WORK');
    expect(sprite?.getAttribute('src')).toBe('kn-character-open.png');
  });
});

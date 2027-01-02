import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { CAPABILITIES } from '@core/data/capabilities.data';
import { CERTIFICATIONS } from '@core/data/certifications.data';
import { SITE_POSTURE } from '@core/data/site-config.data';
import { CapabilitiesComponent } from './capabilities.component';

describe('CapabilitiesComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CapabilitiesComponent],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(CapabilitiesComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render one card per capability by default', () => {
    const fixture = TestBed.createComponent(CapabilitiesComponent);
    fixture.detectChanges();
    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('app-era-card');
    expect(cards.length).toBe(CAPABILITIES.length);
  });

  it('should filter capabilities by domain', () => {
    const fixture = TestBed.createComponent(CapabilitiesComponent);
    fixture.detectChanges();

    fixture.componentInstance.selectDomain('FRONTEND');
    fixture.detectChanges();

    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('app-era-card');
    expect(cards.length).toBe(1);
  });

  it('should render all certification cards and engineering posture items', () => {
    const fixture = TestBed.createComponent(CapabilitiesComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.cert-card').length).toBe(CERTIFICATIONS.length);
    expect(el.querySelectorAll('.posture-item').length).toBe(SITE_POSTURE.length);
  });
});

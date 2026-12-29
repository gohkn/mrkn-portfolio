import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter } from '@angular/router';

import { CERTIFICATIONS } from '@core/data/certifications.data';
import { ERAS } from '@core/data/eras.data';
import { ResumeComponent } from './resume.component';

describe('ResumeComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResumeComponent],
      providers: [provideZonelessChangeDetection(), provideRouter([]), provideAnimationsAsync()],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ResumeComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render all career eras, certifications, and PDF download link', () => {
    const fixture = TestBed.createComponent(ResumeComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.timeline-item').length).toBe(ERAS.length);
    expect(el.querySelectorAll('.cert-row').length).toBe(CERTIFICATIONS.length);
    const pdfLink = el.querySelector('a[href="khai-ning-resume.pdf"]');
    expect(pdfLink).toBeTruthy();
  });

  it('should invoke window.print on printResume()', () => {
    const fixture = TestBed.createComponent(ResumeComponent);
    const spy = spyOn(window, 'print');
    fixture.componentInstance.printResume();
    expect(spy).toHaveBeenCalled();
  });

  it('should copy formatted summary when clipboard is available', async () => {
    const fixture = TestBed.createComponent(ResumeComponent);
    if (navigator.clipboard) {
      const writeSpy = spyOn(navigator.clipboard, 'writeText').and.resolveTo();
      await fixture.componentInstance.copySummary();
      expect(writeSpy).toHaveBeenCalled();
      const arg = writeSpy.calls.mostRecent().args[0] ?? '';
      expect(arg).toContain('Khai Ning (Mr KN)');
    } else {
      await expectAsync(fixture.componentInstance.copySummary()).toBeResolved();
    }
  });
});

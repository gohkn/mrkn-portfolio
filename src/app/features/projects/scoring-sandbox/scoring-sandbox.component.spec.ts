import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { ScoringSandboxComponent } from './scoring-sandbox.component';

describe('ScoringSandboxComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScoringSandboxComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();
  });

  it('should compute ranked equity scores, clamp factor weights, and reset cleanly', () => {
    const fixture = TestBed.createComponent(ScoringSandboxComponent);
    fixture.detectChanges();
    const cmp = fixture.componentInstance;
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('.sandbox-row').length).toBe(3);
    expect(cmp.isCustomWeights()).toBeFalse();

    cmp.adjustWeight('roe', 500);
    cmp.adjustWeight('pe', -500);
    cmp.adjustWeight('pb', 10);
    fixture.detectChanges();

    expect(cmp.roeWeight()).toBe(80);
    expect(cmp.peWeight()).toBe(10);
    expect(cmp.pbWeight()).toBe(40);
    expect(cmp.isCustomWeights()).toBeTrue();
    expect(el.textContent).toContain('Reset');

    cmp.resetWeights();
    fixture.detectChanges();
    expect(cmp.isCustomWeights()).toBeFalse();
    expect(cmp.peWeight()).toBe(40);
  });
});

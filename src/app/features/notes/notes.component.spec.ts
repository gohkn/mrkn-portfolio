import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { TECHNICAL_NOTES } from '@core/data/notes.data';
import { NotesComponent } from './notes.component';

describe('NotesComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotesComponent],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(NotesComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render all technical notes and toggle takeaways', () => {
    const fixture = TestBed.createComponent(NotesComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.note-card').length).toBe(TECHNICAL_NOTES.length);

    const secondId = TECHNICAL_NOTES[1]?.id ?? '';
    fixture.componentInstance.toggleNote(secondId);
    fixture.detectChanges();
    expect(el.textContent).toContain('lcov.info');
  });
});

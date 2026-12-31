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

    fixture.componentInstance.toggleNote(secondId);
    expect(fixture.componentInstance.expandedId()).toBeNull();
  });

  it('should expand note matching ActivatedRoute id param', async () => {
    const targetId = TECHNICAL_NOTES[2]?.id ?? '';
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [NotesComponent],
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        {
          provide: (await import('@angular/router')).ActivatedRoute,
          useValue: { snapshot: { paramMap: { get: () => targetId } } },
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(NotesComponent);
    expect(fixture.componentInstance.expandedId()).toBe(targetId);
  });

  it('should filter notes by clickable tag and clear filter', () => {
    const fixture = TestBed.createComponent(NotesComponent);
    const cmp = fixture.componentInstance;
    const el = fixture.nativeElement as HTMLElement;

    cmp.selectTag('Cypress');
    fixture.detectChanges();
    expect(el.querySelectorAll('.note-card').length).toBe(1);
    expect(el.querySelector('.tag-filter-banner')?.textContent).toContain('Cypress');

    cmp.clearTag();
    fixture.detectChanges();
    expect(el.querySelectorAll('.note-card').length).toBe(TECHNICAL_NOTES.length);
  });
});

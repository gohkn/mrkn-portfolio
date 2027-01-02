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

  it('should expand note matching reactive ActivatedRoute id param and copy link', async () => {
    const { ActivatedRoute, convertToParamMap } = await import('@angular/router');
    const { BehaviorSubject } = await import('rxjs');
    const { ClipboardService } = await import('@core/services/clipboard.service');

    const firstId = TECHNICAL_NOTES[2]?.id ?? '';
    const nextId = TECHNICAL_NOTES[4]?.id ?? '';
    const params$ = new BehaviorSubject(convertToParamMap({ id: firstId }));

    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [NotesComponent],
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { paramMap: convertToParamMap({ id: firstId }) },
            paramMap: params$.asObservable(),
          },
        },
      ],
    }).compileComponents();

    const clipboard = TestBed.inject(ClipboardService);
    const copySpy = spyOn(clipboard, 'copy').and.resolveTo(true);

    const fixture = TestBed.createComponent(NotesComponent);
    expect(fixture.componentInstance.expandedId()).toBe(firstId);

    params$.next(convertToParamMap({ id: nextId }));
    expect(fixture.componentInstance.expandedId()).toBe(nextId);

    await fixture.componentInstance.copyNoteLink(nextId);
    expect(copySpy).toHaveBeenCalled();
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

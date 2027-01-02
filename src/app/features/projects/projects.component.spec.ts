import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { PROJECTS } from '@core/data/projects.data';
import { ProjectsComponent } from './projects.component';

describe('ProjectsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsComponent],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render all projects by default', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('.project-card');
    expect(cards.length).toBe(PROJECTS.length);
  });

  it('should filter projects when category changes', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();

    fixture.componentInstance.selectCategory('banking');
    fixture.detectChanges();

    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('.project-card');
    expect(cards.length).toBe(1);
    expect(cards[0]?.textContent).toContain('Trading-Floor');
  });

  it('should toggle architecture details on button click', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();

    const secondId = PROJECTS[1]?.id ?? '';
    fixture.componentInstance.toggleDetails(secondId);
    fixture.detectChanges();

    const details = (fixture.nativeElement as HTMLElement).querySelectorAll('.project-details');
    expect(details.length).toBe(1);
    expect(details[0]?.querySelectorAll('.flow-node').length).toBeGreaterThanOrEqual(4);
    expect(details[0]?.querySelectorAll('.case-block').length).toBe(3);
    expect(details[0]?.textContent).toContain('PROBLEM');
    expect(details[0]?.textContent).toContain('Azure DevOps');
  });

  it('should filter by clickable tech tag and render artifact preview when present', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();

    fixture.componentInstance.selectTag('Pandas');
    fixture.detectChanges();
    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('.project-card');
    expect(cards.length).toBe(1);

    const screenerId = PROJECTS[2]?.id ?? '';
    fixture.componentInstance.toggleDetails(screenerId);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('KEY TRADE-OFF');
    expect(el.querySelector('.sandbox-card')).toBeTruthy();
    expect(el.querySelector('.artifact-code')).toBeTruthy();

    fixture.componentInstance.adjustWeight('roe', 20);
    fixture.detectChanges();
    expect(el.textContent).toContain('ROE (50%)');
  });

  it('should render empty state on incompatible filters and reset cleanly', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.componentInstance.selectCategory('banking');
    fixture.componentInstance.selectTag('Pandas');
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.empty-state')).toBeTruthy();

    fixture.componentInstance.resetFilters();
    fixture.detectChanges();
    expect(el.querySelectorAll('.project-card').length).toBe(PROJECTS.length);
  });

  it('should toggle tag off, clearTag, collapse details, and clamp sandbox weights', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    const cmp = fixture.componentInstance;
    const el = fixture.nativeElement as HTMLElement;

    cmp.selectTag('Angular');
    fixture.detectChanges();
    expect(el.querySelector('.tag-filter-banner')?.textContent).toContain('Angular');
    cmp.selectTag('Angular');
    fixture.detectChanges();
    expect(el.querySelector('.tag-filter-banner')).toBeNull();

    cmp.selectTag('Docker');
    fixture.detectChanges();
    expect(el.querySelector('.tag-filter-banner')?.textContent).toContain('Docker');
    cmp.clearTag();
    fixture.detectChanges();
    expect(el.querySelector('.tag-filter-banner')).toBeNull();

    const screenerId = PROJECTS[2]?.id ?? '';
    cmp.toggleDetails(screenerId);
    fixture.detectChanges();
    expect(el.querySelectorAll('.project-details').length).toBe(1);

    cmp.adjustWeight('roe', 500);
    cmp.adjustWeight('pe', -500);
    cmp.adjustWeight('pb', 10);
    fixture.detectChanges();
    expect(el.textContent).toContain('ROE (80%)');
    expect(el.textContent).toContain('P/E (10%)');

    cmp.toggleDetails(screenerId);
    fixture.detectChanges();
    expect(el.querySelectorAll('.project-details').length).toBe(0);
  });

  it('should toggle architecture flow node detail and expand project from reactive query param', async () => {
    const { ActivatedRoute, convertToParamMap } = await import('@angular/router');
    const { BehaviorSubject } = await import('rxjs');
    const { ClipboardService } = await import('@core/services/clipboard.service');

    const firstId = PROJECTS[1]?.id ?? '';
    const secondId = PROJECTS[2]?.id ?? '';
    const queryParams$ = new BehaviorSubject(convertToParamMap({ project: firstId }));

    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [ProjectsComponent],
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { queryParamMap: convertToParamMap({ project: firstId }) },
            queryParamMap: queryParams$.asObservable(),
          },
        },
      ],
    }).compileComponents();

    const clipboard = TestBed.inject(ClipboardService);
    const copySpy = spyOn(clipboard, 'copy').and.resolveTo(true);

    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.project-details').length).toBe(1);

    fixture.componentInstance.selectFlowNode('React.js SPA');
    fixture.detectChanges();
    expect(el.querySelector('.flow-detail')?.textContent).toContain('React.js SPA');

    fixture.componentInstance.selectFlowNode('React.js SPA');
    fixture.detectChanges();
    expect(el.querySelector('.flow-detail')).toBeNull();

    // Verify reactive switch clears prior filters and expands newly deep-linked project
    fixture.componentInstance.selectCategory('banking');
    queryParams$.next(convertToParamMap({ project: secondId }));
    fixture.detectChanges();
    expect(el.querySelectorAll('.project-card').length).toBe(PROJECTS.length);
    expect(el.textContent).toContain('INTERACTIVE SCORING SANDBOX');

    await fixture.componentInstance.copyProjectLink(secondId);
    expect(copySpy).toHaveBeenCalled();
  });
});

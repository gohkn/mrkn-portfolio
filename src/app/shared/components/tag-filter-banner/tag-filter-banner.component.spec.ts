import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { TagFilterBannerComponent } from './tag-filter-banner.component';

describe('TagFilterBannerComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TagFilterBannerComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();
  });

  it('should hide when tag is null and emit cleared when clicked', () => {
    const fixture = TestBed.createComponent(TagFilterBannerComponent);
    fixture.componentRef.setInput('label', 'STACK FILTER');
    fixture.componentRef.setInput('tag', null);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.tag-filter-banner')).toBeNull();

    let clearedCount = 0;
    fixture.componentInstance.cleared.subscribe(() => {
      clearedCount += 1;
    });

    fixture.componentRef.setInput('tag', 'Angular');
    fixture.detectChanges();
    expect(el.querySelector('.tag-filter-banner')?.textContent).toContain('STACK FILTER: Angular');

    (el.querySelector('.clear-tag-btn') as HTMLButtonElement | null)?.click();
    expect(clearedCount).toBe(1);
  });
});

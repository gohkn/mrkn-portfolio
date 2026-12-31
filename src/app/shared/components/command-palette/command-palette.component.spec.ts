import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter } from '@angular/router';

import { CommandPaletteComponent } from './command-palette.component';

describe('CommandPaletteComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommandPaletteComponent],
      providers: [provideZonelessChangeDetection(), provideRouter([]), provideAnimationsAsync()],
    }).compileComponents();
  });

  it('should render dialog when open and filter commands by query', async () => {
    const fixture = TestBed.createComponent(CommandPaletteComponent);
    fixture.componentRef.setInput('isOpen', true);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.palette-dialog')).toBeTruthy();

    fixture.componentInstance.query.set('Kubernetes');
    fixture.detectChanges();
    expect(fixture.componentInstance.filteredItems().length).toBe(0);

    fixture.componentInstance.query.set('Resume');
    fixture.detectChanges();
    expect(fixture.componentInstance.filteredItems().length).toBeGreaterThanOrEqual(2);

    const arrowEvent = new KeyboardEvent('keydown', { key: 'ArrowDown' });
    await fixture.componentInstance.onInputKeydown(arrowEvent);
    expect(fixture.componentInstance.selectedIndex()).toBe(1);

    const upEvent = new KeyboardEvent('keydown', { key: 'ArrowUp' });
    await fixture.componentInstance.onInputKeydown(upEvent);
    expect(fixture.componentInstance.selectedIndex()).toBe(0);
  });

  it('should execute Mini-CLI commands when query starts with >', async () => {
    const fixture = TestBed.createComponent(CommandPaletteComponent);
    fixture.componentRef.setInput('isOpen', true);
    fixture.detectChanges();

    fixture.componentInstance.query.set('> whoami');
    await fixture.componentInstance.onInputKeydown(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.cli-console')?.textContent).toContain('Khai Ning (Mr KN)');

    fixture.componentInstance.query.set('> stack');
    await fixture.componentInstance.onInputKeydown(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(el.querySelector('.cli-console')?.textContent).toContain('Angular 22');

    fixture.componentInstance.query.set('> certs');
    await fixture.componentInstance.onInputKeydown(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(el.querySelector('.cli-console')?.textContent).toContain('Cloud');

    fixture.componentInstance.query.set('> help');
    await fixture.componentInstance.onInputKeydown(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(el.querySelector('.cli-console')?.textContent).toContain('Available commands');

    fixture.componentInstance.query.set('> bogus');
    await fixture.componentInstance.onInputKeydown(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(el.querySelector('.cli-console')?.textContent).toContain('Unknown command');

    fixture.componentInstance.query.set('> clear');
    await fixture.componentInstance.onInputKeydown(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(fixture.componentInstance.cliOutput()).toBeNull();
  });

  it('should toggle CLI mode and execute quick actions', async () => {
    const fixture = TestBed.createComponent(CommandPaletteComponent);
    const cmp = fixture.componentInstance;
    fixture.componentRef.setInput('isOpen', true);
    fixture.detectChanges();

    cmp.toggleCliMode();
    expect(cmp.isCliMode()).toBeTrue();
    cmp.toggleCliMode();
    expect(cmp.isCliMode()).toBeFalse();

    const themeItem = cmp.filteredItems().find((i) => i.action === 'toggle-theme');
    if (themeItem) {
      await cmp.runItem(themeItem);
    }
    expect(cmp.query()).toBe('');
  });
});

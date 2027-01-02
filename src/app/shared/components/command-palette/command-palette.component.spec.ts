import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { Router, provideRouter } from '@angular/router';

import { ClipboardService } from '@core/services/clipboard.service';
import { CommandPaletteComponent } from './command-palette.component';

describe('CommandPaletteComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommandPaletteComponent],
      providers: [provideZonelessChangeDetection(), provideRouter([]), provideAnimationsAsync()],
    }).compileComponents();
  });

  it('should render dialog when open, index case studies, and handle keyboard navigation', async () => {
    const router = TestBed.inject(Router);
    const navSpy = spyOn(router, 'navigateByUrl').and.resolveTo(true);

    const fixture = TestBed.createComponent(CommandPaletteComponent);
    fixture.componentRef.setInput('isOpen', true);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.palette-dialog')).toBeTruthy();

    fixture.componentInstance.query.set('ZzzNonexistent');
    fixture.detectChanges();
    expect(fixture.componentInstance.filteredItems().length).toBe(0);
    await fixture.componentInstance.onInputKeydown(
      new KeyboardEvent('keydown', { key: 'ArrowDown' })
    );

    fixture.componentInstance.query.set('Control-M');
    fixture.detectChanges();
    const match = fixture.componentInstance.filteredItems()[0];
    expect(match?.route).toContain('/projects?project=trading-floor-platform');

    const inputEl = el.querySelector('input.palette-input') as HTMLInputElement;
    inputEl.value = 'Resume';
    fixture.componentInstance.onSearch({ target: inputEl } as unknown as Event);
    fixture.detectChanges();
    expect(fixture.componentInstance.filteredItems().length).toBeGreaterThanOrEqual(2);

    await fixture.componentInstance.onInputKeydown(
      new KeyboardEvent('keydown', { key: 'ArrowDown' })
    );
    expect(fixture.componentInstance.selectedIndex()).toBe(1);
    expect(fixture.componentInstance.activeDescendantId()).toBe('cmd-opt-act-pdf');

    await fixture.componentInstance.onInputKeydown(
      new KeyboardEvent('keydown', { key: 'ArrowUp' })
    );
    expect(fixture.componentInstance.selectedIndex()).toBe(0);
    expect(fixture.componentInstance.activeDescendantId()).toBe('cmd-opt-nav-resume');

    await fixture.componentInstance.onInputKeydown(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(navSpy).toHaveBeenCalledWith('/resume');
  });

  it('should execute expanded Mini-CLI commands when query starts with >', async () => {
    const clipboard = TestBed.inject(ClipboardService);
    spyOn(clipboard, 'copy').and.resolveTo(true);
    const router = TestBed.inject(Router);
    const navSpy = spyOn(router, 'navigateByUrl').and.resolveTo(true);

    const fixture = TestBed.createComponent(CommandPaletteComponent);
    fixture.componentRef.setInput('isOpen', true);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const runCli = async (cmd: string): Promise<string> => {
      fixture.componentInstance.query.set(`> ${cmd}`);
      await fixture.componentInstance.onInputKeydown(
        new KeyboardEvent('keydown', { key: 'Enter' })
      );
      fixture.detectChanges();
      return el.querySelector('.cli-console')?.textContent ?? '';
    };

    expect(await runCli('whoami')).toContain('Khai Ning (Mr KN)');
    expect(await runCli('stack')).toContain('Angular 22');
    expect(await runCli('projects')).toContain('Trading-Floor');
    expect(await runCli('notes')).toContain('Zoneless Angular');
    expect(await runCli('certs')).toContain('Cloud');
    expect(await runCli('email')).toContain('kn.code.dev@gmail.com');
    expect(await runCli('theme')).toContain('DARK mode');
    expect(await runCli('help')).toContain('Available commands');
    expect(await runCli('bogus')).toContain('Unknown command');

    fixture.componentInstance.query.set('> cv');
    await fixture.componentInstance.onInputKeydown(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(navSpy).toHaveBeenCalledWith('/resume');

    fixture.componentInstance.query.set('> contact');
    await fixture.componentInstance.onInputKeydown(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(navSpy).toHaveBeenCalledWith('/contact');

    fixture.componentInstance.query.set('> clear');
    await fixture.componentInstance.onInputKeydown(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(fixture.componentInstance.cliOutput()).toBeNull();
  });

  it('should toggle CLI mode and execute href/clipboard/theme quick actions', async () => {
    const clipboard = TestBed.inject(ClipboardService);
    const copySpy = spyOn(clipboard, 'copy').and.resolveTo(true);
    const openSpy = spyOn(window, 'open');

    const fixture = TestBed.createComponent(CommandPaletteComponent);
    const cmp = fixture.componentInstance;
    fixture.componentRef.setInput('isOpen', true);
    fixture.detectChanges();

    cmp.toggleCliMode();
    expect(cmp.isCliMode()).toBeTrue();
    cmp.toggleCliMode();
    expect(cmp.isCliMode()).toBeFalse();

    const pdfItem = cmp.filteredItems().find((i) => i.id === 'act-pdf');
    if (pdfItem) {
      await cmp.runItem(pdfItem);
      expect(openSpy).toHaveBeenCalledWith('khai-ning-resume.pdf', '_blank', 'noopener,noreferrer');
    }

    const emailItem = cmp.filteredItems().find((i) => i.action === 'copy-email');
    if (emailItem) {
      await cmp.runItem(emailItem);
      expect(copySpy).toHaveBeenCalled();
    }

    const themeItem = cmp.filteredItems().find((i) => i.action === 'toggle-theme');
    if (themeItem) {
      await cmp.runItem(themeItem);
    }
    expect(cmp.query()).toBe('');
  });
});

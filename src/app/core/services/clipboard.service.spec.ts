import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatSnackBar } from '@angular/material/snack-bar';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { ClipboardService } from './clipboard.service';

describe('ClipboardService', () => {
  let service: ClipboardService;
  let snackBar: MatSnackBar;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideAnimationsAsync()],
    });
    service = TestBed.inject(ClipboardService);
    snackBar = TestBed.inject(MatSnackBar);
  });

  it('should copy text and open success snackbar when clipboard resolves', async () => {
    const snackSpy = spyOn(snackBar, 'open');
    if (navigator.clipboard) {
      const writeSpy = spyOn(navigator.clipboard, 'writeText').and.resolveTo();
      const copied = await service.copy('hello', 'Copied!');
      expect(copied).toBeTrue();
      expect(writeSpy).toHaveBeenCalledWith('hello');
      expect(snackSpy).toHaveBeenCalledWith('Copied!', 'OK', { duration: 3000 });
    } else {
      const copied = await service.copy('hello', 'Copied!', 'Unavailable');
      expect(copied).toBeFalse();
      expect(snackSpy).toHaveBeenCalledWith('Unavailable', 'OK', { duration: 3000 });
    }
  });

  it('should open fallback snackbar and return false when clipboard rejects', async () => {
    const snackSpy = spyOn(snackBar, 'open');
    if (navigator.clipboard) {
      spyOn(navigator.clipboard, 'writeText').and.rejectWith(new Error('denied'));
    }
    const copied = await service.copy('secret', 'Copied!', 'Manual fallback', 2500);
    expect(copied).toBeFalse();
    expect(snackSpy).toHaveBeenCalledWith('Manual fallback', 'OK', { duration: 2500 });
  });

  it('should handle missing clipboard API gracefully', async () => {
    const snackSpy = spyOn(snackBar, 'open');
    const descriptor = Object.getOwnPropertyDescriptor(Navigator.prototype, 'clipboard');
    if (descriptor?.configurable) {
      spyOnProperty(navigator, 'clipboard', 'get').and.returnValue(
        undefined as unknown as Clipboard
      );
      const copied = await service.copy('text', 'Done', 'No clipboard');
      expect(copied).toBeFalse();
      expect(snackSpy).toHaveBeenCalledWith('No clipboard', 'OK', { duration: 3000 });
    } else {
      expect(service).toBeTruthy();
    }
  });
});

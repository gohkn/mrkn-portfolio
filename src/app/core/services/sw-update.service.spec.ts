import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatSnackBar, MatSnackBarRef, TextOnlySnackBar } from '@angular/material/snack-bar';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { SwUpdate, VersionEvent } from '@angular/service-worker';
import { Subject } from 'rxjs';

import { SwUpdateService } from './sw-update.service';

describe('SwUpdateService', () => {
  it('should no-op safely when SwUpdate is not enabled or omitted', () => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideAnimationsAsync()],
    });
    const service = TestBed.inject(SwUpdateService);
    expect(() => service.init()).not.toThrow();
  });

  it('should prompt user on VERSION_READY and activateUpdate on action click', async () => {
    const versionUpdates$ = new Subject<VersionEvent>();
    const action$ = new Subject<void>();
    const activateUpdateSpy = jasmine.createSpy('activateUpdate').and.resolveTo(true);

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideAnimationsAsync(),
        {
          provide: SwUpdate,
          useValue: {
            isEnabled: true,
            versionUpdates: versionUpdates$.asObservable(),
            activateUpdate: activateUpdateSpy,
          },
        },
      ],
    });

    const service = TestBed.inject(SwUpdateService);
    const snackBar = TestBed.inject(MatSnackBar);
    const reloadSpy = spyOn(service, 'reloadPage').and.stub();
    const snackRef = { onAction: () => action$.asObservable() } as MatSnackBarRef<TextOnlySnackBar>;
    const openSpy = spyOn(snackBar, 'open').and.returnValue(snackRef);

    service.init();
    service.init();

    versionUpdates$.next({
      type: 'VERSION_DETECTED',
      version: { hash: 'v1' },
    });
    expect(openSpy).not.toHaveBeenCalled();

    versionUpdates$.next({
      type: 'VERSION_READY',
      currentVersion: { hash: 'v1' },
      latestVersion: { hash: 'v2' },
    });
    expect(openSpy).toHaveBeenCalledWith('A new portfolio build is ready.', 'Reload', {
      duration: 10000,
    });

    action$.next();
    await Promise.resolve();
    expect(activateUpdateSpy).toHaveBeenCalled();
    expect(reloadSpy).toHaveBeenCalled();
  });

  it('should still reload page when activateUpdate rejects', async () => {
    const activateUpdateSpy = jasmine.createSpy('activateUpdate').and.rejectWith(new Error('fail'));

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideAnimationsAsync(),
        {
          provide: SwUpdate,
          useValue: {
            isEnabled: true,
            versionUpdates: new Subject<VersionEvent>().asObservable(),
            activateUpdate: activateUpdateSpy,
          },
        },
      ],
    });

    const service = TestBed.inject(SwUpdateService);
    const reloadSpy = spyOn(service, 'reloadPage').and.stub();
    await service.applyUpdate();
    expect(activateUpdateSpy).toHaveBeenCalled();
    expect(reloadSpy).toHaveBeenCalled();
  });
});

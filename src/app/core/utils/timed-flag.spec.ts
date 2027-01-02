import { ChangeDetectionStrategy, Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { createTimedFlag } from './timed-flag';

@Component({
  selector: 'app-timed-flag-host',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
})
class HostComponent {
  readonly flag = createTimedFlag(500);
}

describe('createTimedFlag', () => {
  beforeEach(() => {
    jasmine.clock().install();
  });

  afterEach(() => {
    jasmine.clock().uninstall();
  });

  it('should trigger, auto-reset after duration, and support manual reset', () => {
    TestBed.configureTestingModule({
      imports: [HostComponent],
      providers: [provideZonelessChangeDetection()],
    });
    const fixture = TestBed.createComponent(HostComponent);
    const { flag } = fixture.componentInstance;

    expect(flag.active()).toBeFalse();

    flag.trigger();
    expect(flag.active()).toBeTrue();

    jasmine.clock().tick(500);
    expect(flag.active()).toBeFalse();

    flag.trigger();
    expect(flag.active()).toBeTrue();
    flag.reset();
    expect(flag.active()).toBeFalse();

    flag.trigger();
    fixture.destroy();
    jasmine.clock().tick(500);
  });
});

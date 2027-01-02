import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter } from '@angular/router';

import { ContactComponent } from './contact.component';

describe('ContactComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactComponent],
      providers: [provideZonelessChangeDetection(), provideRouter([]), provideAnimationsAsync()],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should start with invalid form (empty required fields)', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();
    const component = fixture.componentInstance as unknown as {
      form: { invalid: boolean };
    };
    expect(component.form.invalid).toBe(true);
  });

  it('should target kn.code.dev@gmail.com and include active topic in mailto href', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.componentInstance.selectTopic('Architecture Review');
    const href = fixture.componentInstance.buildMailtoHref();
    expect(href).toContain('mailto:kn.code.dev@gmail.com');
    expect(href).toContain(encodeURIComponent('[Architecture Review]'));
  });

  it('should strip CR/LF characters from subject fields in mailto href', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    const component = fixture.componentInstance as unknown as {
      form: { patchValue: (v: { name: string }) => void };
      buildMailtoHref: () => string;
    };
    component.form.patchValue({ name: 'Alice\r\nBcc:evil@example.com' });
    const href = component.buildMailtoHref();
    const subjectPart = href.split('&body=')[0] ?? '';
    expect(subjectPart).not.toContain('%0D');
    expect(subjectPart).not.toContain('%0A');
  });

  it('should mark fields touched on invalid submit and build full body on valid submit', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    const component = fixture.componentInstance as unknown as {
      form: {
        touched: boolean;
        patchValue: (v: { name: string; email: string; message: string }) => void;
      };
      onSubmit: () => void;
      buildMailtoHref: () => string;
    };

    component.onSubmit();
    expect(component.form.touched).toBe(true);

    component.form.patchValue({
      name: 'Hiring Lead',
      email: 'lead@example.com',
      message: 'Interested in discussing a senior platform role.',
    });
    component.onSubmit();

    const href = component.buildMailtoHref();
    expect(href).toContain(encodeURIComponent('Hiring Lead'));
    expect(href).toContain(encodeURIComponent('Reply-to: lead@example.com'));
  });

  it('should render vCard download link and copy email and hiring pitch', async () => {
    const { ClipboardService } = await import('@core/services/clipboard.service');
    const clipboard = TestBed.inject(ClipboardService);
    const copySpy = spyOn(clipboard, 'copy').and.resolveTo(true);

    const fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('a[href="khai-ning.vcf"]')).toBeTruthy();

    await fixture.componentInstance.copyEmail();
    await fixture.componentInstance.copyPitch();
    fixture.detectChanges();
    expect(copySpy).toHaveBeenCalledTimes(2);
    expect(el.textContent).toContain('Pitch Copied');
  });
});

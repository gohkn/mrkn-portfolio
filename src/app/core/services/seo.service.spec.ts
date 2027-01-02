import { DOCUMENT } from '@angular/common';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router, provideRouter } from '@angular/router';
import { Subject } from 'rxjs';

import { SeoService } from './seo.service';

describe('SeoService', () => {
  let service: SeoService;
  let meta: Meta;
  let doc: Document;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    });
    service = TestBed.inject(SeoService);
    meta = TestBed.inject(Meta);
    doc = TestBed.inject(DOCUMENT);
  });

  it('should update description, og tags, and canonical URL for /projects', () => {
    service.applyForUrl('/projects?tag=Angular');

    expect(meta.getTag('name="description"')?.content).toContain('Case studies');
    expect(meta.getTag('property="og:title"')?.content).toBe('Selected Work — Khai Ning (Mr KN)');
    expect(meta.getTag('property="og:url"')?.content).toBe(
      'https://gohkn.github.io/mrkn-portfolio/projects'
    );
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://gohkn.github.io/mrkn-portfolio/projects'
    );
  });

  it('should resolve specific note metadata for /notes/:id', () => {
    service.applyForUrl('/notes/zoneless-angular-strict-csp');
    expect(meta.getTag('property="og:title"')?.content).toContain('Zoneless Angular');
  });

  it('should initialize once and react to Router NavigationEnd events', () => {
    const events$ = new Subject<NavigationEnd>();
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        {
          provide: Router,
          useValue: { url: '/', events: events$.asObservable() },
        },
      ],
    });

    const localSeo = TestBed.inject(SeoService);
    const localMeta = TestBed.inject(Meta);
    localSeo.init();
    localSeo.init();

    events$.next(new NavigationEnd(1, '/capabilities', '/capabilities'));
    expect(localMeta.getTag('property="og:title"')?.content).toBe(
      'Capabilities — Khai Ning (Mr KN)'
    );

    localSeo.applyForUrl('/unknown-route');
    expect(localMeta.getTag('property="og:title"')?.content).toBe(
      'Khai Ning (Mr KN) — Senior Full-Stack Engineer'
    );
  });
});

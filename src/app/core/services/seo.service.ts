import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

import { TECHNICAL_NOTES } from '@core/data/notes.data';
import { SITE_META } from '@core/data/site-config.data';

interface RouteSeo {
  readonly title: string;
  readonly description: string;
}

const BASE_CANONICAL = SITE_META.canonicalOrigin;

const ROUTE_SEO: Record<string, RouteSeo> = {
  '/': {
    title: 'Khai Ning (Mr KN) — Senior Full-Stack Engineer',
    description:
      'Senior full-stack engineer with 10+ years delivering banking-grade Angular, .NET Core, SQL Server, Kubernetes, and Control-M systems.',
  },
  '/story': {
    title: 'Experience — Khai Ning (Mr KN)',
    description:
      'Career timeline across investment banking, public-sector transit, and enterprise software engineering.',
  },
  '/projects': {
    title: 'Selected Work — Khai Ning (Mr KN)',
    description:
      'Case studies, system architecture flows, key trade-offs, and interactive scoring sandbox.',
  },
  '/capabilities': {
    title: 'Capabilities — Khai Ning (Mr KN)',
    description:
      'Core engineering pillars, Google Cloud and GitLab certifications, and site security posture.',
  },
  '/notes': {
    title: 'Technical Notes — Khai Ning (Mr KN)',
    description:
      'Engineering notes on zoneless Angular 22, strict CSP, .NET Core resilience, and CI/CD gates.',
  },
  '/resume': {
    title: 'Resume — Khai Ning (Mr KN)',
    description:
      'Printable CV and downloadable PDF resume for Khai Ning (Mr KN), Senior Full-Stack Engineer.',
  },
  '/contact': {
    title: 'Contact — Khai Ning (Mr KN)',
    description:
      'Direct email, vCard (.vcf) download, hiring pitch, GitHub, and LinkedIn channels.',
  },
};

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly router = inject(Router);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private initialized = false;

  init(): void {
    if (this.initialized) {
      return;
    }
    this.initialized = true;
    this.applyForUrl(this.router.url);
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => this.applyForUrl(event.urlAfterRedirects));
  }

  applyForUrl(rawUrl: string): void {
    const cleanPath = (rawUrl.split('?')[0] ?? '/').split('#')[0] ?? '/';
    const seo = this.resolveSeo(cleanPath);
    const canonicalUrl = cleanPath === '/' ? `${BASE_CANONICAL}/` : `${BASE_CANONICAL}${cleanPath}`;

    this.meta.updateTag({ name: 'description', content: seo.description });
    this.meta.updateTag({ property: 'og:title', content: seo.title });
    this.meta.updateTag({ property: 'og:description', content: seo.description });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ name: 'twitter:title', content: seo.title });
    this.meta.updateTag({ name: 'twitter:description', content: seo.description });

    let canonical = this.document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      this.document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }

  private resolveSeo(path: string): RouteSeo {
    if (path.startsWith('/notes/')) {
      const noteId = path.slice('/notes/'.length);
      const note = TECHNICAL_NOTES.find((item) => item.id === noteId);
      if (note) {
        return {
          title: `${note.title} — Khai Ning (Mr KN)`,
          description: note.summary,
        };
      }
    }
    return (
      ROUTE_SEO[path] ??
      ROUTE_SEO['/'] ?? {
        title: 'Khai Ning (Mr KN) — Senior Full-Stack Engineer',
        description: 'Senior full-stack engineer portfolio.',
      }
    );
  }
}

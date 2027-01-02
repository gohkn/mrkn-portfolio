import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';

import { CAPABILITIES } from './capabilities.data';
import { CERTIFICATIONS } from './certifications.data';
import { ERAS } from './eras.data';
import { TECHNICAL_NOTES } from './notes.data';
import { PROJECTS } from './projects.data';
import {
  ABOUT_HIGHLIGHTS,
  ENGINEERING_PRINCIPLES,
  ROLE_FIT_PROFILES,
  SITE_META,
} from './site-config.data';
import { IconRegistryService } from '../services/icon-registry.service';

describe('Portfolio data integrity & policy compliance', () => {
  it('should ensure all data icon keys resolve to valid SVG paths', () => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()],
    });
    const icons = TestBed.inject(IconRegistryService);

    for (const era of ERAS) {
      expect(icons.getPaths(era.iconKey).length).toBeGreaterThan(0);
    }
    for (const cap of CAPABILITIES) {
      expect(icons.getPaths(cap.iconKey).length).toBeGreaterThan(0);
    }
    for (const cert of CERTIFICATIONS) {
      expect(icons.getPaths(cert.iconKey).length).toBeGreaterThan(0);
    }
    for (const project of PROJECTS) {
      expect(icons.getPaths(project.iconKey).length).toBeGreaterThan(0);
    }
  });

  it('should keep project architectureFlow nodes aligned with flowDetails and role-fit references', () => {
    const projectIds = new Set(PROJECTS.map((p) => p.id));
    const noteIds = new Set(TECHNICAL_NOTES.map((n) => n.id));

    for (const project of PROJECTS) {
      for (const node of project.architectureFlow) {
        expect(project.flowDetails?.[node]).toBeTruthy();
      }
    }

    for (const profile of ROLE_FIT_PROFILES) {
      expect(projectIds.has(profile.projectId)).toBeTrue();
      expect(noteIds.has(profile.noteId)).toBeTrue();
    }
  });

  it('should never expose restricted personal location details in portfolio data', () => {
    const payload = JSON.stringify({
      SITE_META,
      ABOUT_HIGHLIGHTS,
      ENGINEERING_PRINCIPLES,
      ROLE_FIT_PROFILES,
      ERAS,
      CAPABILITIES,
      CERTIFICATIONS,
      PROJECTS,
      TECHNICAL_NOTES,
    }).toLowerCase();

    expect(payload).not.toContain('putra heights');
    expect(payload).not.toContain('selangor');
    expect(payload).not.toContain('malaysia');
  });
});

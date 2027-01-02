import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

import { TECHNICAL_NOTES } from '@core/data/notes.data';
import { PROJECTS } from '@core/data/projects.data';
import {
  ABOUT_HIGHLIGHTS,
  ENGINEERING_PRINCIPLES,
  ROLE_FIT_PROFILES,
  SITE_META,
  SITE_STATS,
} from '@core/data/site-config.data';
import { EraIconColor, IconKey, RoleFitId } from '@core/models/era.model';
import { ClipboardService } from '@core/services/clipboard.service';
import { IconComponent } from '@shared/components/era-card/icon.component';
import { ProfileCardComponent } from '@shared/components/profile-card/profile-card.component';

interface HomePathway {
  readonly label: string;
  readonly title: string;
  readonly summary: string;
  readonly route: string;
  readonly iconKey: IconKey;
  readonly iconColor: EraIconColor;
}

const HOME_PATHWAYS: readonly HomePathway[] = [
  {
    label: 'SELECTED WORK',
    title: `${PROJECTS.length} Enterprise & Tooling Systems`,
    summary:
      'Trading-floor Angular/.NET platforms, transit network dashboards, and automated testing kits.',
    route: '/projects',
    iconKey: 'briefcase',
    iconColor: 'orange',
  },
  {
    label: 'EXPERIENCE ARC',
    title: 'A Decade From Monoliths to Kubernetes',
    summary: 'Progression from 2014 enterprise foundations to investment banking systems.',
    route: '/story',
    iconKey: 'code',
    iconColor: 'cyan',
  },
  {
    label: 'STACK & CREDENTIALS',
    title: 'Core Architecture + 5 Certifications',
    summary: 'Google Cloud, GitLab CI/CD, Scrum.org PSM I, OWASP, and SonarQube delivery gates.',
    route: '/capabilities',
    iconKey: 'shield',
    iconColor: 'green',
  },
] as const;

const COPY_FEEDBACK_MS = 2200;

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatButtonModule, ProfileCardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private readonly clipboard = inject(ClipboardService);
  private readonly destroyRef = inject(DestroyRef);
  private briefTimerId: ReturnType<typeof setTimeout> | null = null;

  protected readonly aboutHighlights = ABOUT_HIGHLIGHTS;
  protected readonly principles = ENGINEERING_PRINCIPLES;
  protected readonly roleProfiles = ROLE_FIT_PROFILES;
  protected readonly latestNote = TECHNICAL_NOTES[0];
  protected readonly stats = SITE_STATS;
  protected readonly meta = SITE_META;
  protected readonly pathways = HOME_PATHWAYS;
  protected readonly activeMode = signal<'about' | 'principles' | 'role-fit'>('about');
  protected readonly selectedRoleFit = signal<RoleFitId>('fintech');
  protected readonly copiedBrief = signal(false);

  protected readonly activeRoleProfile = computed(
    () =>
      this.roleProfiles.find((profile) => profile.id === this.selectedRoleFit()) ??
      this.roleProfiles[0]
  );

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.briefTimerId !== null) {
        clearTimeout(this.briefTimerId);
      }
    });
  }

  setMode(mode: 'about' | 'principles' | 'role-fit'): void {
    this.activeMode.set(mode);
  }

  selectRoleFit(roleId: RoleFitId): void {
    this.selectedRoleFit.set(roleId);
    this.copiedBrief.set(false);
  }

  async copyRoleBrief(): Promise<void> {
    const profile = this.activeRoleProfile();
    if (!profile) {
      return;
    }
    const brief = [
      `${this.meta.displayName} — ${profile.label} Fit (${this.meta.yearsExperience}+ Years)`,
      profile.title,
      profile.summary,
      `Key Stack: ${profile.stack.join(' · ')}`,
      `Case Study: https://gohkn.github.io/mrkn-portfolio/projects?project=${profile.projectId}`,
      `Contact: ${this.meta.emailAddress} | ${this.meta.linkedinUrl}`,
    ].join('\n');

    const ok = await this.clipboard.copy(
      brief,
      `Copied ${profile.label} summary to clipboard.`,
      'Clipboard unavailable — visit Contact or Resume to copy summary.'
    );
    if (ok) {
      this.copiedBrief.set(true);
      if (this.briefTimerId !== null) {
        clearTimeout(this.briefTimerId);
      }
      this.briefTimerId = setTimeout(() => {
        this.copiedBrief.set(false);
        this.briefTimerId = null;
      }, COPY_FEEDBACK_MS);
    }
  }
}

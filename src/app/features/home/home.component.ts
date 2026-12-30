import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

import { TECHNICAL_NOTES } from '@core/data/notes.data';
import { PROJECTS } from '@core/data/projects.data';
import {
  ABOUT_HIGHLIGHTS,
  ENGINEERING_PRINCIPLES,
  SITE_META,
  SITE_STATS,
} from '@core/data/site-config.data';
import { EraIconColor, IconKey } from '@core/models/era.model';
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

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatButtonModule, ProfileCardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  protected readonly aboutHighlights = ABOUT_HIGHLIGHTS;
  protected readonly principles = ENGINEERING_PRINCIPLES;
  protected readonly latestNote = TECHNICAL_NOTES[0];
  protected readonly stats = SITE_STATS;
  protected readonly meta = SITE_META;
  protected readonly pathways = HOME_PATHWAYS;
  protected readonly activeMode = signal<'about' | 'principles'>('about');

  setMode(mode: 'about' | 'principles'): void {
    this.activeMode.set(mode);
  }
}

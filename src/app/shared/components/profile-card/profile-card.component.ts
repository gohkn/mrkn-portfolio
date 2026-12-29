import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SITE_META } from '@core/data/site-config.data';
import { IconComponent } from '@shared/components/era-card/icon.component';

interface ProfileMatrixRow {
  readonly label: string;
  readonly value: string;
}

const PROFILE_ROWS: readonly ProfileMatrixRow[] = [
  {
    label: 'CORE STACK',
    value: 'Angular · TypeScript · .NET Core · C# · SQL Server',
  },
  {
    label: 'CLOUD & OPS',
    value: 'Kubernetes · Docker · Control-M · Azure DevOps · GitLab CI',
  },
  {
    label: 'DOMAINS',
    value: 'Investment Banking · Public-Sector Transit · Enterprise',
  },
  {
    label: 'CREDENTIALS',
    value: 'GCP Professional Cloud Developer · ACE · GitLab CI/CD · PSM I',
  },
] as const;

@Component({
  selector: 'app-profile-card',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './profile-card.component.html',
  styleUrl: './profile-card.component.scss',
})
export class ProfileCardComponent {
  protected readonly meta = SITE_META;
  protected readonly rows = PROFILE_ROWS;
}

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CERTIFICATIONS } from '@core/data/certifications.data';
import { SITE_META } from '@core/data/site-config.data';
import { IconComponent } from '@shared/components/era-card/icon.component';

interface ProfileMatrixRow {
  readonly label: string;
  readonly value: string;
}

const DIGIVICE_STATUSES: readonly string[] = [
  'KN-LINK // READY',
  'KN-LINK // ANGULAR 22',
  'KN-LINK // .NET + K8S',
  'KN-LINK // OPEN TO WORK',
] as const;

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
  protected readonly certs = CERTIFICATIONS;
  protected readonly statusIndex = signal(0);
  protected readonly spriteHopping = signal(false);
  protected readonly activeStatus = computed(
    () => DIGIVICE_STATUSES[this.statusIndex()] ?? 'KN-LINK // READY'
  );

  protected cycleStatus(): void {
    this.statusIndex.update((i) => (i + 1) % DIGIVICE_STATUSES.length);
    this.spriteHopping.set(true);
    setTimeout(() => this.spriteHopping.set(false), 360);
  }
}

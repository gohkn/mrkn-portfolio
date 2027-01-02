import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { CERTIFICATIONS } from '@core/data/certifications.data';
import { SITE_META } from '@core/data/site-config.data';
import { IconComponent } from '@shared/components/era-card/icon.component';

interface ProfileMatrixRow {
  readonly label: string;
  readonly value: string;
}

interface DigiviceMode {
  readonly status: string;
  readonly image: string;
  readonly alt: string;
  readonly telemetry: string;
}

const DEFAULT_DIGIVICE_MODE: DigiviceMode = {
  status: 'KN-LINK // READY',
  image: 'kn-character.png',
  alt: 'Khai Ning (Mr KN) pixel-art digital character — Ready mode',
  telemetry: 'EXP: 10+ YRS · CERTS: 5 · CVES: 0',
};

const DIGIVICE_MODES: readonly DigiviceMode[] = [
  DEFAULT_DIGIVICE_MODE,
  {
    status: 'KN-LINK // ANGULAR 22',
    image: 'kn-character-angular.png',
    alt: 'Khai Ning (Mr KN) pixel-art character coding on a cyan laptop — Angular 22 mode',
    telemetry: 'ZONELESS · SIGNALS · CSP STRICT',
  },
  {
    status: 'KN-LINK // .NET + K8S',
    image: 'kn-character-ops.png',
    alt: 'Khai Ning (Mr KN) pixel-art character with cloud server and wrench — .NET and Kubernetes mode',
    telemetry: 'KUBERNETES · DOCKER · CONTROL-M',
  },
  {
    status: 'KN-LINK // OPEN TO WORK',
    image: 'kn-character-open.png',
    alt: 'Khai Ning (Mr KN) pixel-art character waving cheerfully — Open to Work mode',
    telemetry: 'SENIOR FULL-STACK · PLATFORM',
  },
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
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private preloadTimerId: ReturnType<typeof setTimeout> | null = null;
  private hopTimerId: ReturnType<typeof setTimeout> | null = null;

  protected readonly meta = SITE_META;
  protected readonly rows = PROFILE_ROWS;
  protected readonly certs = CERTIFICATIONS;
  protected readonly statusIndex = signal(0);
  protected readonly spriteHopping = signal(false);
  protected readonly activeMode = computed(
    () => DIGIVICE_MODES[this.statusIndex()] ?? DEFAULT_DIGIVICE_MODE
  );

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.preloadTimerId !== null) {
        clearTimeout(this.preloadTimerId);
      }
      if (this.hopTimerId !== null) {
        clearTimeout(this.hopTimerId);
      }
    });

    afterNextRender(() => {
      const win = this.document.defaultView;
      if (!win || typeof win.Image === 'undefined') {
        return;
      }
      this.preloadTimerId = setTimeout(() => {
        for (const mode of DIGIVICE_MODES.slice(1)) {
          const img = new win.Image();
          img.src = mode.image;
        }
        this.preloadTimerId = null;
      }, 400);
    });
  }

  protected cycleStatus(): void {
    this.statusIndex.update((i) => (i + 1) % DIGIVICE_MODES.length);
    this.spriteHopping.set(true);
    if (this.hopTimerId !== null) {
      clearTimeout(this.hopTimerId);
    }
    this.hopTimerId = setTimeout(() => {
      this.spriteHopping.set(false);
      this.hopTimerId = null;
    }, 360);
  }
}

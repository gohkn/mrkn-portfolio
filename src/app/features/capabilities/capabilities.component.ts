import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CAPABILITIES } from '@core/data/capabilities.data';
import { CERTIFICATIONS } from '@core/data/certifications.data';
import { SITE_POSTURE } from '@core/data/site-config.data';
import { EraCardComponent } from '@shared/components/era-card/era-card.component';
import { IconComponent } from '@shared/components/era-card/icon.component';

@Component({
  selector: 'app-capabilities',
  imports: [RouterLink, EraCardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './capabilities.component.html',
  styleUrl: './capabilities.component.scss',
})
export class CapabilitiesComponent {
  protected readonly capabilities = CAPABILITIES;
  protected readonly certifications = CERTIFICATIONS;
  protected readonly postureItems = SITE_POSTURE;
  protected readonly selectedDomain = signal<string>('all');

  protected readonly filteredCapabilities = computed(() => {
    const domain = this.selectedDomain();
    if (domain === 'all') {
      return CAPABILITIES;
    }
    return CAPABILITIES.filter((cap) => cap.label === domain);
  });

  selectDomain(domain: string): void {
    this.selectedDomain.set(domain);
  }
}

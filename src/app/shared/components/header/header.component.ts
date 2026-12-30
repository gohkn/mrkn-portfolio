import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatRippleModule } from '@angular/material/core';

import { SITE_META } from '@core/data/site-config.data';
import { ThemeService } from '@core/services/theme.service';
import { IconComponent } from '@shared/components/era-card/icon.component';

interface NavRoute {
  readonly label: string;
  readonly path: string;
  readonly exact?: boolean;
}

const NAV_ROUTES: readonly NavRoute[] = [
  { label: 'Overview', path: '/', exact: true },
  { label: 'Experience', path: '/story' },
  { label: 'Projects', path: '/projects' },
  { label: 'Capabilities', path: '/capabilities' },
  { label: 'Notes', path: '/notes' },
  { label: 'Resume', path: '/resume' },
  { label: 'Contact', path: '/contact' },
] as const;

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, MatRippleModule, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected readonly theme = inject(ThemeService);
  protected readonly meta = SITE_META;
  protected readonly navRoutes = NAV_ROUTES;
  readonly openPalette = output<void>();
}

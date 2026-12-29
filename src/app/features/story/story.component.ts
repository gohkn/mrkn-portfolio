import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ERAS } from '@core/data/eras.data';
import { EraCardComponent } from '@shared/components/era-card/era-card.component';

@Component({
  selector: 'app-story',
  imports: [RouterLink, EraCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './story.component.html',
  styleUrl: './story.component.scss',
})
export class StoryComponent {
  protected readonly eras = ERAS;
  protected readonly selectedEra = signal<string>('all');

  protected readonly filteredEras = computed(() => {
    const selected = this.selectedEra();
    if (selected === 'all') {
      return ERAS;
    }
    return ERAS.filter((era) => era.date === selected);
  });

  selectEra(date: string): void {
    this.selectedEra.set(date);
  }
}

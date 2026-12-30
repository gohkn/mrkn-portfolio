import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { TECHNICAL_NOTES } from '@core/data/notes.data';

@Component({
  selector: 'app-notes',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './notes.component.html',
  styleUrl: './notes.component.scss',
})
export class NotesComponent {
  protected readonly notes = TECHNICAL_NOTES;
  readonly expandedId = signal<string | null>(TECHNICAL_NOTES[0]?.id ?? null);

  toggleNote(id: string): void {
    this.expandedId.update((current) => (current === id ? null : id));
  }
}

import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { TECHNICAL_NOTES } from '@core/data/notes.data';

@Component({
  selector: 'app-notes',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './notes.component.html',
  styleUrl: './notes.component.scss',
})
export class NotesComponent {
  private readonly route = inject(ActivatedRoute);
  protected readonly notes = TECHNICAL_NOTES;
  readonly expandedId = signal<string | null>(this.resolveInitialId());

  toggleNote(id: string): void {
    this.expandedId.update((current) => (current === id ? null : id));
  }

  private resolveInitialId(): string | null {
    const paramId = this.route.snapshot.paramMap.get('id');
    if (paramId && TECHNICAL_NOTES.some((note) => note.id === paramId)) {
      return paramId;
    }
    return TECHNICAL_NOTES[0]?.id ?? null;
  }
}

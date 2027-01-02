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
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { TECHNICAL_NOTES } from '@core/data/notes.data';
import { SITE_META } from '@core/data/site-config.data';
import { ClipboardService } from '@core/services/clipboard.service';
import { TagFilterBannerComponent } from '@shared/components/tag-filter-banner/tag-filter-banner.component';

@Component({
  selector: 'app-notes',
  imports: [RouterLink, TagFilterBannerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './notes.component.html',
  styleUrl: './notes.component.scss',
})
export class NotesComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly document = inject(DOCUMENT);
  private readonly clipboard = inject(ClipboardService);
  private readonly destroyRef = inject(DestroyRef);
  private scrollTimerId: ReturnType<typeof setTimeout> | null = null;

  protected readonly notes = TECHNICAL_NOTES;
  readonly expandedId = signal<string | null>(this.resolveInitialId());
  readonly selectedTag = signal<string | null>(null);
  protected readonly filteredNotes = computed(() => {
    const tag = this.selectedTag();
    return tag === null
      ? TECHNICAL_NOTES
      : TECHNICAL_NOTES.filter((note) => note.tags.includes(tag));
  });

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.scrollTimerId !== null) {
        clearTimeout(this.scrollTimerId);
      }
    });

    this.route.paramMap?.pipe(takeUntilDestroyed()).subscribe((params) => {
      const paramId = params.get('id');
      if (paramId && TECHNICAL_NOTES.some((note) => note.id === paramId)) {
        this.selectedTag.set(null);
        this.expandedId.set(paramId);
        this.scrollToNote(paramId);
      }
    });

    const initialParam = this.route.snapshot?.paramMap?.get('id');
    if (initialParam && TECHNICAL_NOTES.some((note) => note.id === initialParam)) {
      afterNextRender(() => this.scrollToNote(initialParam));
    }
  }

  toggleNote(id: string): void {
    this.expandedId.update((current) => (current === id ? null : id));
  }

  selectTag(tag: string): void {
    this.selectedTag.update((current) => (current === tag ? null : tag));
  }

  clearTag(): void {
    this.selectedTag.set(null);
  }

  async copyNoteLink(noteId: string): Promise<void> {
    const url = `${SITE_META.canonicalOrigin}/notes/${encodeURIComponent(noteId)}`;
    await this.clipboard.copy(url, 'Copied note permalink to clipboard.', url, 2500);
  }

  private scrollToNote(noteId: string): void {
    if (this.scrollTimerId !== null) {
      clearTimeout(this.scrollTimerId);
    }
    this.scrollTimerId = setTimeout(() => {
      this.document
        .getElementById(`note-${noteId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      this.scrollTimerId = null;
    }, 0);
  }

  private resolveInitialId(): string | null {
    const paramId = this.route.snapshot?.paramMap?.get('id');
    if (paramId && TECHNICAL_NOTES.some((note) => note.id === paramId)) {
      return paramId;
    }
    return TECHNICAL_NOTES[0]?.id ?? null;
  }
}

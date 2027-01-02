import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-tag-filter-banner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (tag(); as activeTag) {
      <div class="tag-filter-banner mono">
        <span>{{ label() }}: {{ activeTag }}</span>
        <button type="button" class="clear-tag-btn mono" (click)="cleared.emit()">Clear ×</button>
      </div>
    }
  `,
})
export class TagFilterBannerComponent {
  readonly label = input.required<string>();
  readonly tag = input.required<string | null>();
  readonly cleared = output<void>();
}

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

export interface SampleEquity {
  readonly ticker: string;
  readonly pe: number;
  readonly pb: number;
  readonly roe: number;
}

const DEFAULT_WEIGHTS = { pe: 40, pb: 30, roe: 30 } as const;

const SAMPLE_EQUITIES: readonly SampleEquity[] = [
  { ticker: 'EQUITY_A', pe: 9.4, pb: 0.85, roe: 14.2 },
  { ticker: 'EQUITY_B', pe: 11.1, pb: 1.02, roe: 16.8 },
  { ticker: 'EQUITY_C', pe: 14.5, pb: 1.35, roe: 19.4 },
] as const;

@Component({
  selector: 'app-scoring-sandbox',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="sandbox-card">
      <div class="details-label mono">INTERACTIVE SCORING SANDBOX (SIGNALS)</div>
      <div class="sandbox-controls">
        <div class="weight-ctrl mono">
          <span>P/E ({{ peWeight() }}%)</span>
          <button
            type="button"
            class="mini-btn"
            aria-label="Decrease P/E weight"
            (click)="adjustWeight('pe', -10)"
          >
            −
          </button>
          <button
            type="button"
            class="mini-btn"
            aria-label="Increase P/E weight"
            (click)="adjustWeight('pe', 10)"
          >
            +
          </button>
        </div>
        <div class="weight-ctrl mono">
          <span>P/B ({{ pbWeight() }}%)</span>
          <button
            type="button"
            class="mini-btn"
            aria-label="Decrease P/B weight"
            (click)="adjustWeight('pb', -10)"
          >
            −
          </button>
          <button
            type="button"
            class="mini-btn"
            aria-label="Increase P/B weight"
            (click)="adjustWeight('pb', 10)"
          >
            +
          </button>
        </div>
        <div class="weight-ctrl mono">
          <span>ROE ({{ roeWeight() }}%)</span>
          <button
            type="button"
            class="mini-btn"
            aria-label="Decrease ROE weight"
            (click)="adjustWeight('roe', -10)"
          >
            −
          </button>
          <button
            type="button"
            class="mini-btn"
            aria-label="Increase ROE weight"
            (click)="adjustWeight('roe', 10)"
          >
            +
          </button>
        </div>
        @if (isCustomWeights()) {
          <button type="button" class="clear-tag-btn mono" (click)="resetWeights()">Reset</button>
        }
      </div>
      <div class="sandbox-table mono">
        @for (row of scoredEquities(); track row.ticker; let i = $index) {
          <div class="sandbox-row">
            <span>#{{ i + 1 }} {{ row.ticker }}</span>
            <span>P/E {{ row.pe }} · P/B {{ row.pb }} · ROE {{ row.roe }}%</span>
            <strong>{{ row.score }}</strong>
          </div>
        }
      </div>
    </div>
  `,
})
export class ScoringSandboxComponent {
  readonly peWeight = signal<number>(DEFAULT_WEIGHTS.pe);
  readonly pbWeight = signal<number>(DEFAULT_WEIGHTS.pb);
  readonly roeWeight = signal<number>(DEFAULT_WEIGHTS.roe);

  readonly isCustomWeights = computed(
    () =>
      this.peWeight() !== DEFAULT_WEIGHTS.pe ||
      this.pbWeight() !== DEFAULT_WEIGHTS.pb ||
      this.roeWeight() !== DEFAULT_WEIGHTS.roe
  );

  readonly scoredEquities = computed(() => {
    const wPe = this.peWeight();
    const wPb = this.pbWeight();
    const wRoe = this.roeWeight();
    const totalW = Math.max(1, wPe + wPb + wRoe);
    return SAMPLE_EQUITIES.map((eq) => {
      const peScore = Math.max(0, 100 - eq.pe * 4);
      const pbScore = Math.max(0, 100 - eq.pb * 35);
      const roeScore = Math.min(100, eq.roe * 4.5);
      const score =
        Math.round(((peScore * wPe + pbScore * wPb + roeScore * wRoe) / totalW) * 10) / 10;
      return { ...eq, score };
    }).sort((a, b) => b.score - a.score);
  });

  adjustWeight(factor: 'pe' | 'pb' | 'roe', delta: number): void {
    const target =
      factor === 'pe' ? this.peWeight : factor === 'pb' ? this.pbWeight : this.roeWeight;
    target.update((v) => Math.min(80, Math.max(10, v + delta)));
  }

  resetWeights(): void {
    this.peWeight.set(DEFAULT_WEIGHTS.pe);
    this.pbWeight.set(DEFAULT_WEIGHTS.pb);
    this.roeWeight.set(DEFAULT_WEIGHTS.roe);
  }
}

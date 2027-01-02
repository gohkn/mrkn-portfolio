import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { PROJECTS } from '@core/data/projects.data';
import { ProjectCategory, ProjectItem } from '@core/models/era.model';
import { ClipboardService } from '@core/services/clipboard.service';
import { IconComponent } from '@shared/components/era-card/icon.component';

interface CategoryOption {
  readonly id: ProjectCategory;
  readonly label: string;
}

const CATEGORY_OPTIONS: readonly CategoryOption[] = [
  { id: 'all', label: 'All Work' },
  { id: 'banking', label: 'Banking' },
  { id: 'transit', label: 'Transit' },
  { id: 'tooling', label: 'Tooling' },
  { id: 'side-builds', label: 'Side Builds' },
] as const;

export interface SampleEquity {
  readonly ticker: string;
  readonly pe: number;
  readonly pb: number;
  readonly roe: number;
}

const SAMPLE_EQUITIES: readonly SampleEquity[] = [
  { ticker: 'EQUITY_A', pe: 9.4, pb: 0.85, roe: 14.2 },
  { ticker: 'EQUITY_B', pe: 11.1, pb: 1.02, roe: 16.8 },
  { ticker: 'EQUITY_C', pe: 14.5, pb: 1.35, roe: 19.4 },
] as const;

@Component({
  selector: 'app-projects',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly document = inject(DOCUMENT);
  private readonly clipboard = inject(ClipboardService);

  protected readonly categories = CATEGORY_OPTIONS;
  protected readonly selectedCategory = signal<ProjectCategory>('all');
  protected readonly selectedTag = signal<string | null>(null);
  protected readonly expandedId = signal<string | null>(this.resolveInitialExpandedId());
  protected readonly selectedFlowNode = signal<string | null>(null);

  protected readonly peWeight = signal(40);
  protected readonly pbWeight = signal(30);
  protected readonly roeWeight = signal(30);

  constructor() {
    this.route.queryParamMap?.pipe(takeUntilDestroyed()).subscribe((params) => {
      const targetId = params.get('project');
      if (targetId && PROJECTS.some((p) => p.id === targetId)) {
        this.selectedCategory.set('all');
        this.selectedTag.set(null);
        this.selectedFlowNode.set(null);
        this.expandedId.set(targetId);
        this.scrollToProject(targetId);
      }
    });

    const queryProject = this.route.snapshot?.queryParamMap?.get('project');
    if (queryProject && PROJECTS.some((p) => p.id === queryProject)) {
      afterNextRender(() => this.scrollToProject(queryProject));
    }
  }

  protected readonly scoredEquities = computed(() => {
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

  protected readonly filteredProjects = computed(() => {
    const category = this.selectedCategory();
    const tag = this.selectedTag();
    return PROJECTS.filter((project) => {
      const matchesCat = category === 'all' || project.category === category;
      const matchesTag = tag === null || project.tags.includes(tag);
      return matchesCat && matchesTag;
    });
  });

  adjustWeight(factor: 'pe' | 'pb' | 'roe', delta: number): void {
    const target =
      factor === 'pe' ? this.peWeight : factor === 'pb' ? this.pbWeight : this.roeWeight;
    target.update((v) => Math.min(80, Math.max(10, v + delta)));
  }

  selectCategory(category: ProjectCategory): void {
    this.selectedCategory.set(category);
  }

  selectTag(tag: string): void {
    this.selectedTag.update((current) => (current === tag ? null : tag));
  }

  clearTag(): void {
    this.selectedTag.set(null);
  }

  resetFilters(): void {
    this.selectedCategory.set('all');
    this.selectedTag.set(null);
  }

  toggleDetails(projectId: string): void {
    this.selectedFlowNode.set(null);
    this.expandedId.update((current) => (current === projectId ? null : projectId));
  }

  selectFlowNode(node: string): void {
    this.selectedFlowNode.update((current) => (current === node ? null : node));
  }

  activeFlowDetail(project: ProjectItem): string | null {
    const node = this.selectedFlowNode();
    if (!node || !project.flowDetails) {
      return null;
    }
    return project.flowDetails[node] ?? null;
  }

  async copyProjectLink(projectId: string): Promise<void> {
    const win = this.document.defaultView;
    const base = win ? `${win.location.origin}${win.location.pathname}` : '/projects';
    const url = `${base}?project=${encodeURIComponent(projectId)}`;
    await this.clipboard.copy(url, 'Copied case study link to clipboard.', url, 2500);
  }

  countFor(category: ProjectCategory): number {
    if (category === 'all') {
      return PROJECTS.length;
    }
    return PROJECTS.filter((project) => project.category === category).length;
  }

  private scrollToProject(projectId: string): void {
    setTimeout(() => {
      this.document
        .getElementById(`project-${projectId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  }

  private resolveInitialExpandedId(): string | null {
    const queryProject = this.route.snapshot?.queryParamMap?.get('project');
    if (queryProject && PROJECTS.some((p) => p.id === queryProject)) {
      return queryProject;
    }
    return PROJECTS[0]?.id ?? null;
  }
}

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

import { PROJECTS } from '@core/data/projects.data';
import { ProjectCategory, ProjectItem } from '@core/models/era.model';
import { ClipboardService } from '@core/services/clipboard.service';
import { IconComponent } from '@shared/components/icon/icon.component';
import { TagFilterBannerComponent } from '@shared/components/tag-filter-banner/tag-filter-banner.component';
import { ScoringSandboxComponent } from './scoring-sandbox/scoring-sandbox.component';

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

@Component({
  selector: 'app-projects',
  imports: [RouterLink, IconComponent, TagFilterBannerComponent, ScoringSandboxComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly document = inject(DOCUMENT);
  private readonly clipboard = inject(ClipboardService);
  private readonly destroyRef = inject(DestroyRef);
  private scrollTimerId: ReturnType<typeof setTimeout> | null = null;

  protected readonly categories = CATEGORY_OPTIONS;
  protected readonly selectedCategory = signal<ProjectCategory>('all');
  protected readonly selectedTag = signal<string | null>(null);
  protected readonly expandedId = signal<string | null>(this.resolveInitialExpandedId());
  protected readonly selectedFlowNode = signal<string | null>(null);

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.scrollTimerId !== null) {
        clearTimeout(this.scrollTimerId);
      }
    });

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

  protected readonly filteredProjects = computed(() => {
    const category = this.selectedCategory();
    const tag = this.selectedTag();
    return PROJECTS.filter((project) => {
      const matchesCat = category === 'all' || project.category === category;
      const matchesTag = tag === null || project.tags.includes(tag);
      return matchesCat && matchesTag;
    });
  });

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
    if (this.scrollTimerId !== null) {
      clearTimeout(this.scrollTimerId);
    }
    this.scrollTimerId = setTimeout(() => {
      this.document
        .getElementById(`project-${projectId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      this.scrollTimerId = null;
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

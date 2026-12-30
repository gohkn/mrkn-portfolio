import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PROJECTS } from '@core/data/projects.data';
import { ProjectCategory } from '@core/models/era.model';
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

@Component({
  selector: 'app-projects',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  protected readonly categories = CATEGORY_OPTIONS;
  protected readonly selectedCategory = signal<ProjectCategory>('all');
  protected readonly selectedTag = signal<string | null>(null);
  protected readonly expandedId = signal<string | null>(PROJECTS[0]?.id ?? null);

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

  toggleDetails(projectId: string): void {
    this.expandedId.update((current) => (current === projectId ? null : projectId));
  }

  countFor(category: ProjectCategory): number {
    if (category === 'all') {
      return PROJECTS.length;
    }
    return PROJECTS.filter((project) => project.category === category).length;
  }
}

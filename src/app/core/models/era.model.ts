/**
 * Portfolio domain models and shared UI type definitions.
 * `IconKey` is a closed string union so templates can't introduce invalid icons.
 */

export type EraIconColor = 'cyan' | 'green' | 'orange' | 'purple' | 'pink';

export type ThemeMode = 'light' | 'dark';

export type ProjectCategory = 'all' | 'banking' | 'transit' | 'tooling' | 'side-builds';

export type IconKey =
  | 'code'
  | 'grid'
  | 'cloud'
  | 'chart'
  | 'monitor'
  | 'database'
  | 'settings'
  | 'shield'
  | 'user'
  | 'mail'
  | 'sun'
  | 'moon'
  | 'arrow-up'
  | 'github'
  | 'linkedin'
  | 'file'
  | 'copy'
  | 'check'
  | 'briefcase'
  | 'printer'
  | 'external'
  | 'sparkles'
  | 'home'
  | 'book'
  | 'download';

export interface Era {
  readonly date: string;
  readonly iconColor: EraIconColor;
  readonly iconKey: IconKey;
  readonly title: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly footerItems: readonly string[];
}

export interface Capability {
  readonly label: string;
  readonly iconColor: EraIconColor;
  readonly iconKey: IconKey;
  readonly title: string;
  readonly description: string;
  readonly tags: readonly string[];
}

export interface Certification {
  readonly name: string;
  readonly issuer: string;
  readonly date: string;
  readonly iconColor: EraIconColor;
  readonly iconKey: IconKey;
  readonly credentialUrl: string;
}

export interface ProjectCaseStudy {
  readonly problem: string;
  readonly approach: string;
  readonly outcome: string;
  readonly tradeOff: string;
}

export interface ProjectArtifactPreview {
  readonly label: string;
  readonly code: string;
}

export interface ProjectItem {
  readonly id: string;
  readonly category: Exclude<ProjectCategory, 'all'>;
  readonly categoryLabel: string;
  readonly period: string;
  readonly roleScope: string;
  readonly iconColor: EraIconColor;
  readonly iconKey: IconKey;
  readonly title: string;
  readonly summary: string;
  readonly architecture: string;
  readonly architectureFlow: readonly string[];
  readonly flowDetails?: Readonly<Record<string, string>>;
  readonly caseStudy: ProjectCaseStudy;
  readonly deliveryNotes: readonly string[];
  readonly tags: readonly string[];
  readonly artifactPreview?: ProjectArtifactPreview;
  readonly repoUrl?: string;
}

export interface ContactLink {
  readonly position: string;
  readonly label: string;
  readonly href: string;
  readonly route?: string;
  readonly external?: boolean;
  readonly copyValue?: string;
}

export interface StatItem {
  readonly value: string;
  readonly suffix?: string;
  readonly label: string;
}

export interface AboutHighlight {
  readonly label: string;
  readonly title: string;
  readonly description: string;
}

export interface TechnicalNote {
  readonly id: string;
  readonly topic: string;
  readonly readTime: string;
  readonly title: string;
  readonly summary: string;
  readonly takeaways: readonly string[];
  readonly tags: readonly string[];
}

export type RoleFitId = 'fintech' | 'frontend' | 'platform';

export interface RoleFitProfile {
  readonly id: RoleFitId;
  readonly label: string;
  readonly title: string;
  readonly summary: string;
  readonly stack: readonly string[];
  readonly projectId: string;
  readonly projectTitle: string;
  readonly noteId: string;
  readonly noteTitle: string;
}

export interface PostureItem {
  readonly label: string;
  readonly value: string;
}

import type { Locale } from '#lib/i18n/index.ts';

export interface TocEntry {
  id: string;
  text: string;
  depth: 2 | 3;
}

export interface ArticleMeta {
  slug: string;
  locale: Locale;
  /** Locale-less path, e.g. `/articles/bday24`. */
  path: string;
  title: string;
  description: string;
  cover?: string;
  date?: string;
  published: boolean;
  tags: string[];
  readingMinutes: number;
}

export interface Article extends ArticleMeta {
  html: string;
  plain: string;
  toc: TocEntry[];
}

export interface TagInfo {
  tag: string;
  slug: string;
  count: number;
}

export interface SearchDoc {
  slug: string;
  path: string;
  title: string;
  description: string;
  tags: string[];
  text: string;
}

export type ProjectKind = 'building' | 'organising' | 'tinkering';
export type ProjectStatus = 'active' | 'paused' | 'archived';
export type ProjectSize = 'lg' | 'md' | 'sm';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectHighlight {
  title: string;
  subtitle?: string;
  href?: string;
  image?: string;
}

export interface ProjectMeta {
  slug: string;
  locale: Locale;
  /** Locale-less path, e.g. `/projects/kit-gamejam`. */
  path: string;
  title: string;
  summary: string;
  cover?: string;
  role?: string;
  from: string;
  to?: string;
  status: ProjectStatus;
  kind: ProjectKind;
  size: ProjectSize;
  featured: boolean;
  order: number;
  /** Tool ids from `#lib/data/tools.ts`. */
  tools: string[];
  links: ProjectLink[];
  highlights: ProjectHighlight[];
  /** Explicit article slugs. */
  articles: string[];
  /** Articles with any of these tags are linked as well. */
  articleTags: string[];
  /** Related project slugs. */
  related: string[];
}

export interface Project extends ProjectMeta {
  html: string;
}

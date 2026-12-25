import { z } from 'zod';
import { LOCALES, isLocale, type Locale } from '#lib/i18n/index.ts';
import { parseDocument, renderMarkdown } from './markdown';
import { getArticleMetas, getArticlesByTag } from './index';
import { tagSlug } from '#lib/tags.ts';
import type { ArticleMeta, Project, ProjectMeta } from './types';

const year = z.union([z.string(), z.number()]).transform((v) => String(v));

export const projectFrontmatterSchema = z.object({
  title: z.string().min(1),
  summary: z.string().default(''),
  cover: z.string().optional(),
  role: z.string().optional(),
  from: year,
  to: year.optional(),
  status: z.enum(['active', 'paused', 'archived']).default('active'),
  kind: z.enum(['building', 'organising', 'tinkering']),
  size: z.enum(['lg', 'md', 'sm']).default('sm'),
  featured: z.boolean().default(false),
  order: z.number().default(100),
  tools: z.array(z.string()).default([]),
  links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  highlights: z
    .array(
      z.object({
        title: z.string(),
        subtitle: z.string().optional(),
        href: z.string().optional(),
        image: z.string().optional(),
      }),
    )
    .default([]),
  articles: z.array(z.string()).default([]),
  articleTags: z.array(z.string()).default([]),
  related: z.array(z.string()).default([]),
});
export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;

// Baked in at build time like the articles (see ./index.ts).
const projectFiles = import.meta.glob('/content/projects/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function buildProject(locale: Locale, slug: string, source: string): Project {
  const { meta, body } = parseDocument(source, projectFrontmatterSchema);
  const { html } = renderMarkdown(body, locale);
  return { ...meta, slug, locale, path: `/projects/${slug}`, html };
}

function loadProjects(): Record<Locale, Project[]> {
  const byLocale = Object.fromEntries(LOCALES.map((l) => [l, [] as Project[]])) as Record<
    Locale,
    Project[]
  >;
  for (const [file, source] of Object.entries(projectFiles)) {
    const m = file.match(/\/content\/projects\/([^/]+)\/([^/]+)\.md$/);
    if (!m || !isLocale(m[1])) continue;
    try {
      byLocale[m[1]].push(buildProject(m[1], m[2], source));
    } catch (err) {
      throw new Error(`Invalid project ${file}: ${(err as Error).message}`, { cause: err });
    }
  }
  for (const list of Object.values(byLocale)) {
    list.sort((a, b) => a.order - b.order || b.from.localeCompare(a.from));
  }
  return byLocale;
}

const projects = loadProjects();

export function getProjects(locale: Locale): Project[] {
  return projects[locale];
}

export function toProjectMeta(project: Project): ProjectMeta {
  const { html: _html, ...meta } = project;
  return meta;
}

export function getProjectMetas(locale: Locale): ProjectMeta[] {
  return getProjects(locale).map(toProjectMeta);
}

export function getProject(locale: Locale, slug: string): Project | undefined {
  return getProjects(locale).find((p) => p.slug === slug);
}

export function getFeaturedProject(locale: Locale): ProjectMeta | undefined {
  const list = getProjects(locale);
  return toProjectMeta(list.find((p) => p.featured) ?? list[0]);
}

/** Articles linked to a project: explicit slugs plus everything tagged with one of its tags. */
export function getProjectArticles(locale: Locale, project: ProjectMeta): ArticleMeta[] {
  const all = getArticleMetas(locale);
  const seen = new Set<string>();
  const out: ArticleMeta[] = [];
  const push = (a: ArticleMeta) => {
    if (seen.has(a.slug)) return;
    seen.add(a.slug);
    out.push(a);
  };
  for (const slug of project.articles) {
    const a = all.find((x) => x.slug === slug);
    if (a) push(a);
  }
  for (const tag of project.articleTags) getArticlesByTag(locale, tagSlug(tag)).forEach(push);
  return out.sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
}

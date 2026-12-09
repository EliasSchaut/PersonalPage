import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getProject, getProjectArticles, toProjectMeta } from '#lib/server/content/projects.ts';

export const load: PageServerLoad = ({ locals, params }) => {
  const project = getProject(locals.locale, params.slug);
  if (!project) error(404);
  return {
    project,
    articles: getProjectArticles(locals.locale, project),
    related: project.related
      .map((slug) => getProject(locals.locale, slug))
      .filter((p) => p !== undefined)
      .map(toProjectMeta),
  };
};

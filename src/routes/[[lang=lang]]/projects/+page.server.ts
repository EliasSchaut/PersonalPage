import type { PageServerLoad } from './$types';
import { getProjectArticles, getProjectMetas } from '$lib/server/content/projects';

export const load: PageServerLoad = ({ locals }) => ({
  projects: getProjectMetas(locals.locale).map((p) => ({
    ...p,
    articleCount: getProjectArticles(locals.locale, p).length,
  })),
});

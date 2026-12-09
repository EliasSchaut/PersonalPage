import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { isLocale } from '#lib/i18n/index.ts';
import { getSearchIndex } from '#lib/server/content/index.ts';

export const GET: RequestHandler = ({ params }) => {
  if (!isLocale(params.lang)) error(404);
  return Response.json(getSearchIndex(params.lang), {
    headers: { 'Cache-Control': 'public, max-age=3600' },
  });
};

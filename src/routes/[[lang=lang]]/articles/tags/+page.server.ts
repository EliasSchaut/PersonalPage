import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { localePath } from '#lib/i18n/index.ts';

// Tags are filters on the article list now; keep old links working.
export const load: PageServerLoad = ({ locals }) => {
  redirect(308, localePath(locals.locale, '/articles'));
};

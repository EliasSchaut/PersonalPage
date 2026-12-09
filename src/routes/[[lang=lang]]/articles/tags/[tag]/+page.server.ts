import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { localePath } from '#lib/i18n/index.ts';
import { tagHref } from '#lib/tags.ts';

// Tags are filters on the article list now; keep old links working.
export const load: PageServerLoad = ({ locals, params }) => {
  redirect(308, localePath(locals.locale, tagHref(params.tag.toLowerCase())));
};

import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { sendContactMail, validateContact } from '#lib/server/mail.ts';
import { getArticleMetas, getTags } from '#lib/server/content/index.ts';
import { getFeaturedProject, getProjectMetas } from '#lib/server/content/projects.ts';

export const load: PageServerLoad = ({ locals }) => {
  const articles = getArticleMetas(locals.locale);
  return {
    latest: articles[0],
    featured: getFeaturedProject(locals.locale),
    counts: {
      projects: getProjectMetas(locals.locale).length,
      articles: articles.length,
      tags: getTags(locals.locale).length,
    },
  };
};

export const actions: Actions = {
  contact: async ({ request }) => {
    const data = await request.formData();
    const email = String(data.get('email') ?? '');
    const message = String(data.get('message') ?? '');
    const error = validateContact(email, message);
    if (error) return fail(400, { contact: { error, email, message } });
    try {
      await sendContactMail({ email, message });
    } catch (err) {
      console.error('contact mail failed', err);
      return fail(500, { contact: { error: 'home.contact.form.error_generic', email, message } });
    }
    return { contact: { success: true } };
  },
};

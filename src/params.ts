import { defineParams } from '@sveltejs/kit/params';

/** Matches the non-default locale prefix (`/de/...`). English has no prefix. */
const matchLang = (param: string) => param === 'de';

export const params = defineParams({
  lang: (param) => (matchLang(param) ? param : undefined),
});

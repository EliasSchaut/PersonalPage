import { defineParams } from '@sveltejs/kit/params';

export const params = defineParams({
  /** Matches the non-default locale prefix (`/de/...`). English has no prefix. */
  lang: (param) => (param === 'de' ? param : undefined),
});

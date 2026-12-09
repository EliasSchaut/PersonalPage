/** URL slug for a tag (`Meta` -> `meta`, `Ü Test` -> `u-test`). Shared by server and client. */
export function tagSlug(tag: string): string {
  return tag
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Article list filtered by a tag (`/articles?tag=meta`); pass it through `i18n.path`. */
export function tagHref(slug: string): string {
  return `/articles?tag=${encodeURIComponent(slug)}`;
}

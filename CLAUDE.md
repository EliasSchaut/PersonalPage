# CLAUDE.md

Personal website schaut.dev — SvelteKit 3 (Svelte 5, runes), Tailwind 4, adapter-node, pnpm.

## Commands

- `pnpm dev` / `pnpm build` / `pnpm start` (`node build`); `pnpm dev:services` starts MailDev (`docker-compose.dev.yml`) for the contact form.
- `pnpm check` (svelte-check), `pnpm lint` (prettier + eslint), `pnpm format`
- `pnpm test` (vitest), `pnpm test:e2e` (playwright, builds + previews on :4173)
- `pnpm covers [yy]` renders the Bday/Metagame article covers (`scripts/generate-covers.mjs`, needs Playwright Chromium)
- Run `pnpm lint && pnpm check && pnpm test` before committing.

## Layout

- `src/routes/[[lang=lang]]/…` — all pages; `lang` matches only `de`. EN has no prefix, DE is `/de/…`.
- `src/hooks.server.ts` — locale + theme from URL/cookies, sets `locals.locale`/`locals.theme`.
- `src/lib/i18n/` — `en.json`/`de.json` (keys must stay in sync, tested), `getI18n()` context (`t`, `path`, `formatDate`).
- `src/lib/server/content/` — markdown pipeline (gray-matter → zod → remark/rehype), loaded at build time via `import.meta.glob`. Server-only. `index.ts` = articles, `projects.ts` = projects.
- `src/lib/components/` — UI; icons via `~icons/heroicons/*` and `~icons/simple-icons/*` (unplugin-icons). Tool icons are Simple Icons listed once in `components/tools/icons.ts` (static imports, `currentColor`); a tool without an icon renders a monogram.
- `src/lib/data/` — static lists: `tools.ts` (id + group, ids referenced from project frontmatter), `journey.ts` (work/study/volunteer timeline, About page), socials, donate.
- Legal (imprint + privacy) lives on one page: `/legal`; `/imprint` and `/privacy` redirect there.
- `content/articles/<en|de>/<slug>.md` — same slugs in both locales. Frontmatter: `title, description, cover (/articles/covers/x.jpg), date (YYYY-MM-DD), published, tags`.
- `content/projects/<en|de>/<slug>.md` — six activity blocks, one page each (`/projects/<slug>`). Frontmatter: `title, summary, cover (/projects/covers/x.svg), role, from, to, status, kind (building|organising|tinkering), size (lg|md|sm, bento tile), featured (exactly one), order, tools (ids), links, highlights, articles (slugs), articleTags, related`. Body is the story.
- `static/admin/` — Sveltia CMS (`config.yml`, collections `articles` + `projects`); OAuth endpoints in `src/routes/api/oauth/`.
- Env vars are declared once in `src/env.ts` (`defineEnvVars`, read at startup, never `static`) and imported from `$app/env/private` (see `.env.example`). `$env/*` is deprecated.
- Imports from `src/lib` use the `#lib/…` subpath import with the file extension (`#lib/i18n/index.ts`, `#lib/components/Card.svelte`); `$lib` no longer exists. Route param matchers live in `src/params.ts`.

## Conventions

- Build hrefs with `i18n.path('/x')`, never hardcode `/de`.
- Links in `content/` stay unprefixed too (`/articles/x`); the markdown pipeline adds `/de` for German documents.
- Inline HTML in markdown is allowed (`<mark>`, `<br>`); no MDC syntax.
- Never hold locale/theme in module-level `$state` (SSR leak) — use the context from `+layout.svelte`.
- `+layout.svelte` picks the main width by route: `narrow` (article lists), `article` (single article, sidebar toc from `lg`), `wide` (everything else).
- Prettier: 2 spaces, single quotes, trailing commas, width 100.
- Deploy: CI (`ci.yml` job `deploy`) builds + pushes `kidilias/personalpage` on every push to `main` and POSTs the deploy webhook (`DEPLOY_WEBHOOK_URL` var, `DEPLOY_WEBHOOK_SECRET`); the server pulls. Content is baked in at build time, so `/admin` commits deploy the same way. Listmonk runs as a separate stack (`docker-compose.listmonk.yml`).

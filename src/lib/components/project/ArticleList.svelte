<script lang="ts">
  import type { ArticleMeta } from '#lib/server/content/types.ts';
  import { getI18n } from '#lib/i18n/context.svelte.ts';

  let { articles }: { articles: ArticleMeta[] } = $props();
  const i18n = getI18n();
</script>

{#if articles.length === 0}
  <p class="text-[15px] text-second-600 dark:text-second-300">{i18n.t('projects.no_articles')}</p>
{:else}
  <ul class="flex flex-col gap-2">
    {#each articles as a (a.slug)}
      <li>
        <a
          href={i18n.path(a.path)}
          class="flex items-center gap-3 rounded-2xl border border-transparent p-2 transition hover:border-prime-400 hover:bg-white/50 dark:hover:bg-white/5"
        >
          {#if a.cover}
            <img
              src={a.cover}
              alt=""
              width="56"
              height="56"
              loading="lazy"
              class="h-14 w-14 shrink-0 rounded-xl object-cover"
            />
          {/if}
          <span class="flex min-w-0 flex-col">
            <span class="truncate font-bold text-second-900 dark:text-white">{a.title}</span>
            <span class="text-[13px] text-second-600 dark:text-second-300">
              {#if a.date}{i18n.formatDate(a.date, { dateStyle: 'medium' })} ·
              {/if}{i18n.t('articles.reading_time', { minutes: a.readingMinutes })}
            </span>
          </span>
        </a>
      </li>
    {/each}
  </ul>
{/if}

<script lang="ts">
  import Badge from '../Badge.svelte';
  import ToolChips from '../tools/ToolChips.svelte';
  import { getI18n } from '#lib/i18n/context.svelte.ts';
  import type { ProjectMeta } from '#lib/server/content/types.ts';

  let { project, articleCount = 0 }: { project: ProjectMeta; articleCount?: number } = $props();
  const i18n = getI18n();
  const large = $derived(project.size === 'lg');
</script>

<article
  class={[
    'glass glass-hover group relative flex w-full flex-col gap-4 rounded-3xl p-5',
    large && 'md:p-6',
  ]}
>
  {#if project.cover}
    <img
      src={project.cover}
      alt=""
      width="1200"
      height="675"
      loading="lazy"
      class={[
        'w-full rounded-2xl object-cover transition-transform duration-300 group-hover:scale-[1.02]',
        large
          ? 'aspect-[2/1]'
          : project.size === 'md'
            ? 'aspect-[2/1] object-left md:aspect-square'
            : 'aspect-[2/1]',
      ]}
    />
  {/if}
  <div
    class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-bold text-second-600 dark:text-second-300"
  >
    <span class="eyebrow">{i18n.t(`projects.filter.${project.kind}`)}</span>
    <span class="tabular-nums">{project.from} – {project.to ?? i18n.t('common.today')}</span>
  </div>
  <h3 class={['font-extrabold text-second-900 dark:text-white', large ? 'text-2xl' : 'text-xl']}>
    <a href={i18n.path(project.path)} class="after:absolute after:inset-0 after:rounded-3xl">
      {project.title}
    </a>
  </h3>
  <p
    class={[
      'text-[15px] leading-7 text-second-700 dark:text-second-200',
      large ? 'line-clamp-4' : 'line-clamp-3',
    ]}
  >
    {project.summary}
  </p>
  <div class="mt-auto flex flex-wrap items-center gap-1.5">
    <ToolChips ids={project.tools.slice(0, large ? 5 : 3)} size="sm" />
    {#if articleCount > 0}
      <Badge
        content={articleCount === 1
          ? i18n.t('projects.articles_one')
          : i18n.t('projects.articles_count', { count: articleCount })}
      />
    {/if}
  </div>
</article>

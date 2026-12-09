<script lang="ts">
  import SeoHead from '#lib/components/SeoHead.svelte';
  import Header from '#lib/components/layout/Header.svelte';
  import ProjectTile from '#lib/components/project/ProjectTile.svelte';
  import { getI18n } from '#lib/i18n/context.svelte.ts';
  import { site } from '#lib/data/socials.ts';
  import type { ProjectKind } from '#lib/server/content/types.ts';
  import ArchiveBoxIcon from '~icons/heroicons/archive-box';
  import ArrowTopRightOnSquareIcon from '~icons/heroicons/arrow-top-right-on-square';

  let { data } = $props();
  const i18n = getI18n();

  type Filter = 'all' | ProjectKind;
  const filters: Filter[] = ['all', 'building', 'organising', 'tinkering'];
  let filter = $state<Filter>('all');
  const shown = $derived(
    filter === 'all' ? data.projects : data.projects.filter((p) => p.kind === filter),
  );
</script>

<SeoHead title={i18n.t('nav.projects')} description={i18n.t('projects.intro')} />

<Header title={i18n.t('projects.title')} intro={i18n.t('projects.intro')}>
  <div class="flex flex-wrap gap-2" role="group" aria-label={i18n.t('nav.projects')}>
    {#each filters as f (f)}
      <button
        type="button"
        class={['pill min-h-9 px-3.5 text-sm', filter === f && 'pill-active']}
        aria-pressed={filter === f}
        onclick={() => (filter = f)}
      >
        {i18n.t(`projects.filter.${f}`)}
      </button>
    {/each}
  </div>

  <ul class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-6">
    {#each shown as project (project.slug)}
      <li
        class={[
          'flex',
          project.size === 'lg' ? 'md:col-span-4' : 'md:col-span-2',
          project.size === 'lg' && 'sm:col-span-2',
        ]}
      >
        <ProjectTile {project} articleCount={project.articleCount} />
      </li>
    {/each}
    {#if filter === 'all'}
      <li class="flex sm:col-span-2 md:col-span-6">
        <a
          href="{site.repo.replace(/\/PersonalPage$/, '')}?tab=repositories&type=archived"
          target="_blank"
          rel="noopener noreferrer"
          class="glass glass-hover flex w-full flex-col gap-3 rounded-3xl p-6 sm:flex-row sm:items-center sm:gap-6"
        >
          <span class="icon-tile"><ArchiveBoxIcon aria-hidden="true" /></span>
          <div class="flex-1">
            <h3 class="text-lg font-extrabold text-second-900 dark:text-white">
              {i18n.t('projects.archive.title')}
            </h3>
            <p class="text-[15px] text-second-600 dark:text-second-300">
              {i18n.t('projects.archive.desc')}
            </p>
          </div>
          <span
            class="inline-flex items-center gap-1.5 text-sm font-extrabold text-prime-600 dark:text-prime-300"
          >
            {i18n.t('projects.archive.link')}
            <ArrowTopRightOnSquareIcon class="h-4 w-4" aria-hidden="true" />
          </span>
        </a>
      </li>
    {/if}
  </ul>
</Header>

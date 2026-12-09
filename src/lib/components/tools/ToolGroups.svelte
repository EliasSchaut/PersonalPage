<script lang="ts">
  import { TOOL_GROUPS, toolsByGroup } from '#lib/data/tools.ts';
  import { site } from '#lib/data/socials.ts';
  import { getI18n } from '#lib/i18n/context.svelte.ts';
  import ArrowTopRightOnSquareIcon from '~icons/heroicons/arrow-top-right-on-square';
  import ToolChip from './ToolChip.svelte';

  let { class: className = '' }: { class?: string } = $props();
  const i18n = getI18n();
  const groups = toolsByGroup();
</script>

<div class={['grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3', className]}>
  {#each TOOL_GROUPS as group (group)}
    <section class="glass flex flex-col gap-3 rounded-3xl p-5">
      <h3
        class="text-xs font-extrabold tracking-[0.1em] text-second-600 uppercase dark:text-second-300"
      >
        {i18n.t(`tools.groups.${group}`)}
      </h3>
      <ul class="flex flex-wrap gap-1.5">
        {#each groups[group] as tool (tool.id)}
          <li><ToolChip {tool} /></li>
        {/each}
      </ul>
      {#if group === 'infra'}
        <a
          href={site.hosting}
          target="_blank"
          rel="noopener noreferrer"
          class="mt-auto inline-flex items-center gap-1.5 text-sm font-extrabold text-prime-600 dark:text-prime-300"
        >
          {i18n.t('tools.hosting_live')}
          <ArrowTopRightOnSquareIcon class="h-4 w-4" aria-hidden="true" />
        </a>
      {/if}
    </section>
  {/each}
</div>

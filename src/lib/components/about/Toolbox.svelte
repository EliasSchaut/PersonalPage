<script lang="ts">
  import { tools } from '#lib/data/tools.ts';
  import { getI18n } from '#lib/i18n/context.svelte.ts';
  import ToolChip from '../tools/ToolChip.svelte';
  import ArrowDownIcon from '~icons/heroicons/arrow-down';

  /** Compact toolbox for the About sidebar: a handful of chips plus a link to the full groups. */
  let { ids, href }: { ids: string[]; href: string } = $props();
  const i18n = getI18n();
  const shown = $derived(ids.map((id) => tools.find((t) => t.id === id)).filter((t) => !!t));
  const rest = $derived(tools.length - shown.length);
</script>

<section class="glass flex flex-col gap-3 rounded-3xl p-6">
  <h2 class="eyebrow">{i18n.t('about.toolbox')}</h2>
  <ul class="flex flex-wrap gap-1.5">
    {#each shown as tool (tool.id)}
      <li><ToolChip {tool} size="sm" /></li>
    {/each}
    {#if rest > 0}
      <li>
        <span class="badge min-h-7 text-[12.5px]">
          {i18n.t('about.toolbox_more', { count: rest })}
        </span>
      </li>
    {/if}
  </ul>
  <a
    {href}
    class="inline-flex items-center gap-1.5 text-sm font-extrabold text-prime-600 dark:text-prime-300"
  >
    {i18n.t('about.toolbox_all')}
    <ArrowDownIcon class="h-4 w-4" aria-hidden="true" />
  </a>
</section>

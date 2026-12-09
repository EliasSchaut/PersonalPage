<script lang="ts">
  import { toolById } from '#lib/data/tools.ts';
  import ToolChip from './ToolChip.svelte';

  /** Chips for a list of tool ids (unknown ids are skipped). */
  let {
    ids,
    size = 'md',
    class: className = '',
  }: { ids: string[]; size?: 'sm' | 'md'; class?: string } = $props();
  const list = $derived(ids.map((id) => toolById.get(id)).filter((t) => t !== undefined));
</script>

<ul class={['flex flex-wrap gap-1.5', className]}>
  {#each list as tool (tool.id)}
    <li><ToolChip {tool} {size} /></li>
  {/each}
</ul>

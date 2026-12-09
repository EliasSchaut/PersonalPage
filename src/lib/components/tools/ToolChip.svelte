<script lang="ts">
  import type { Tool } from '#lib/data/tools.ts';
  import { toolIcons } from './icons';

  let { tool, size = 'md' }: { tool: Tool; size?: 'sm' | 'md' } = $props();
  const Icon = $derived(tool.icon ? toolIcons[tool.icon] : undefined);
  const monogram = $derived(
    tool.name
      .replace(/[^A-Za-z0-9+#]/g, '')
      .slice(0, 2)
      .toUpperCase(),
  );
</script>

<a
  href={tool.href}
  target="_blank"
  rel="noopener noreferrer"
  class={[
    'badge tool-chip gap-1.5 pl-2',
    size === 'sm' ? 'min-h-7 text-[12.5px]' : 'min-h-8 text-[13.5px]',
  ]}
>
  {#if Icon}
    <Icon class={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} aria-hidden="true" />
  {:else}
    <span
      class={[
        'flex items-center justify-center rounded-md bg-prime-500/15 font-display font-extrabold text-prime-700 dark:text-prime-200',
        size === 'sm' ? 'h-3.5 w-3.5 text-[7px]' : 'h-4 w-4 text-[8px]',
      ]}
      aria-hidden="true"
    >
      {monogram}
    </span>
  {/if}
  {tool.name}
</a>

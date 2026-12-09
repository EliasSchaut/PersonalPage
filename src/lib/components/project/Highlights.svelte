<script lang="ts">
  import type { ProjectHighlight } from '#lib/server/content/types.ts';
  import ArrowTopRightOnSquareIcon from '~icons/heroicons/arrow-top-right-on-square';

  let { highlights }: { highlights: ProjectHighlight[] } = $props();
  const external = (href: string) => /^https?:\/\//.test(href);
</script>

<ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
  {#each highlights as h (h.title)}
    <li class="glass glass-hover relative flex flex-col gap-3 rounded-3xl p-4">
      {#if h.image}
        <img
          src={h.image}
          alt=""
          loading="lazy"
          class="aspect-video w-full rounded-2xl object-cover"
        />
      {/if}
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <p class="font-bold text-second-900 dark:text-white">
            {#if h.href}
              <a
                href={h.href}
                target={external(h.href) ? '_blank' : undefined}
                rel={external(h.href) ? 'noopener noreferrer' : undefined}
                class="after:absolute after:inset-0 after:rounded-3xl"
              >
                {h.title}
              </a>
            {:else}
              {h.title}
            {/if}
          </p>
          {#if h.subtitle}
            <p class="text-[14px] text-second-600 dark:text-second-300">{h.subtitle}</p>
          {/if}
        </div>
        {#if h.href}
          <ArrowTopRightOnSquareIcon
            class="h-4 w-4 shrink-0 text-second-400 dark:text-second-400"
            aria-hidden="true"
          />
        {/if}
      </div>
    </li>
  {/each}
</ul>

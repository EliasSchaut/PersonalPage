<script lang="ts">
  import type { TocEntry } from '#lib/server/content/types.ts';
  import { getI18n } from '#lib/i18n/context.svelte.ts';

  /** `inline`: collapsible box in the text flow. `sidebar`: sticky list that tracks the heading in view. */
  let { toc, variant = 'inline' }: { toc: TocEntry[]; variant?: 'inline' | 'sidebar' } = $props();
  const i18n = getI18n();

  let active = $state<string | undefined>();

  $effect(() => {
    if (variant !== 'sidebar' || toc.length < 2) return;
    const headings = toc
      .map((e) => document.getElementById(e.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!headings.length) return;
    active = headings[0].id;
    const observer = new IntersectionObserver(
      (entries) => {
        // topmost heading that entered the upper part of the viewport wins
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) active = hit.target.id;
      },
      { rootMargin: '-96px 0px -60% 0px', threshold: 0 },
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  });
</script>

{#if toc.length > 1}
  {#if variant === 'sidebar'}
    <nav aria-label={i18n.t('articles.toc')} class="glass rounded-3xl p-5 text-[15px]">
      <p class="eyebrow">{i18n.t('articles.toc')}</p>
      <ol class="mt-3 flex flex-col gap-0.5">
        {#each toc as entry (entry.id)}
          <li>
            <a
              href="#{entry.id}"
              aria-current={active === entry.id ? 'location' : undefined}
              class={[
                'block border-l-2 py-1 pr-2 leading-6 transition',
                entry.depth === 3 ? 'pl-6' : 'pl-3',
                active === entry.id
                  ? 'border-prime-500 font-bold text-prime-600 dark:border-prime-300 dark:text-prime-300'
                  : 'border-transparent text-second-600 hover:text-prime-600 dark:text-second-300 dark:hover:text-prime-300',
              ]}
            >
              {entry.text}
            </a>
          </li>
        {/each}
      </ol>
    </nav>
  {:else}
    <nav aria-label={i18n.t('articles.toc')} class="not-prose glass my-8 rounded-3xl p-5 text-base">
      <details open class="group">
        <summary
          class="cursor-pointer list-none font-display text-lg font-extrabold text-second-900 dark:text-white"
        >
          {i18n.t('articles.toc')}
        </summary>
        <ol class="mt-3 space-y-1">
          {#each toc as entry (entry.id)}
            <li class={entry.depth === 3 ? 'ml-4' : ''}>
              <a
                href="#{entry.id}"
                class="block py-1 text-second-700 transition hover:text-prime-600 dark:text-second-200 dark:hover:text-prime-300"
              >
                {entry.text}
              </a>
            </li>
          {/each}
        </ol>
      </details>
    </nav>
  {/if}
{/if}

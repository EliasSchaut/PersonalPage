<script lang="ts">
  import Avatar from '../Avatar.svelte';
  import { getI18n } from '#lib/i18n/context.svelte.ts';
  import { site } from '#lib/data/socials.ts';
  import { CV_URL } from '#lib/data/journey.ts';
  import ArrowDownTrayIcon from '~icons/heroicons/arrow-down-tray';
  import EnvelopeIcon from '~icons/heroicons/envelope';

  const i18n = getI18n();
  const facts = ['doing', 'running', 'hosting', 'playing'] as const;
  /** Groups behind "Organise", linked in the facts list. */
  const running = [
    { name: 'KIT GameJam', href: 'https://gamejam.hsg.kit.edu' },
    { name: 'Level 42', href: 'https://lvl42.de' },
  ];
  /** Where I study and work, linked under the name. */
  const places = [
    { name: 'KIT', href: 'https://www.kit.edu' },
    { name: 'andrena', href: 'https://www.andrena.de' },
  ];
  const linkClass =
    'font-semibold text-prime-600 underline-offset-4 hover:underline dark:text-prime-300';
</script>

<div class="glass flex flex-col gap-5 rounded-3xl p-6">
  <Avatar size="medium" />
  <div>
    <h2 class="text-xl font-extrabold text-second-900 dark:text-white">{site.name}</h2>
    <p class="text-[15px] text-second-600 dark:text-second-300">
      Karlsruhe
      {#each places as place (place.href)}
        · <a href={place.href} target="_blank" rel="noopener noreferrer" class={linkClass}>
          {place.name}
        </a>
      {/each}
    </p>
  </div>
  <dl class="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-[15px]">
    {#each facts as fact (fact)}
      <dt class="font-bold text-second-600 dark:text-second-300">
        {i18n.t(`about.facts.${fact}`)}
      </dt>
      <dd class="text-second-800 dark:text-second-100">
        {#if fact === 'running'}
          {#each running as group, i (group.href)}
            {i > 0 ? ', ' : ''}<a
              href={group.href}
              target="_blank"
              rel="noopener noreferrer"
              class={linkClass}
            >
              {group.name}
            </a>
          {/each}
        {:else if fact === 'hosting'}
          {const [before, after] = $derived(i18n.t('about.facts.hosting_value').split('{link}'))}
          {before}<a
            href={site.hosting}
            target="_blank"
            rel="noopener noreferrer"
            class={linkClass}
          >
            schaut.app
          </a>{after}
        {:else}
          {i18n.t(`about.facts.${fact}_value`)}
        {/if}
      </dd>
    {/each}
  </dl>
  <div class="flex flex-wrap gap-2">
    <a
      class="btn btn-ghost min-h-10 px-4 text-sm"
      href={CV_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      {i18n.t('about.cv')}
      <ArrowDownTrayIcon class="h-4 w-4" aria-hidden="true" />
    </a>
    <a class="btn btn-ghost min-h-10 px-4 text-sm" href="mailto:{site.email}">
      {i18n.t('about.mail')}
      <EnvelopeIcon class="h-4 w-4" aria-hidden="true" />
    </a>
  </div>
</div>

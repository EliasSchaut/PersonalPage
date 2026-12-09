<script lang="ts">
  import SeoHead from '#lib/components/SeoHead.svelte';
  import Card from '#lib/components/Card.svelte';
  import Timeline from '#lib/components/Timeline.svelte';
  import ProfileCard from '#lib/components/about/ProfileCard.svelte';
  import Toolbox from '#lib/components/about/Toolbox.svelte';
  import ToolGroups from '#lib/components/tools/ToolGroups.svelte';
  import { journey, type JourneyKind } from '#lib/data/journey.ts';
  import { site } from '#lib/data/socials.ts';
  import { getI18n } from '#lib/i18n/context.svelte.ts';
  import MapIcon from '~icons/heroicons/map';
  import ClockIcon from '~icons/heroicons/clock';
  import WrenchScrewdriverIcon from '~icons/heroicons/wrench-screwdriver';

  const i18n = getI18n();
  const tr = (s: string) => (s.includes('.') && !s.includes(' ') ? i18n.t(s) : s);

  /** Last time the "Now" block was edited (see `about.now.text` in the i18n files). */
  const NOW_UPDATED = '2026-12-09';
  const GGJ_URL = 'https://globalgamejam.org/jam-sites/2027/ggj27-goes-land-kit-gamejam-karlsruhe';
  const nowParts = $derived(i18n.t('about.now.text').split('{ggj}'));
  const toolsParts = $derived(i18n.t('about.tools_lead').split('{link}'));
  const TOOLBOX = [
    'typescript',
    'svelte',
    'vue',
    'java',
    'godot',
    'docker',
    'postgresql',
    'arduino',
  ];

  type Filter = 'all' | 'work' | 'volunteer';
  let filter = $state<Filter>('all');
  const filters: Filter[] = ['all', 'work', 'volunteer'];
  const kinds: Record<Filter, JourneyKind[]> = {
    all: ['work', 'study', 'volunteer'],
    work: ['work', 'study'],
    volunteer: ['volunteer'],
  };
  const events = $derived(
    journey
      .filter((e) => kinds[filter].includes(e.kind))
      .map((e) => ({
        title: tr(e.title),
        desc: e.desc ? tr(e.desc) : undefined,
        time: `${e.from} – ${e.to ?? i18n.t('common.today')}`,
      })),
  );
</script>

<SeoHead title={i18n.t('nav.about')} description={i18n.t('about.lead')} />

<div class="flex flex-col gap-y-14 sm:gap-y-16">
  <div class="grid grid-cols-1 gap-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-start">
    <aside class="flex flex-col gap-6 lg:sticky lg:top-24">
      <div class="rise rise-1"><ProfileCard /></div>
      <div class="rise rise-2"><Toolbox ids={TOOLBOX} href="#tools" /></div>
    </aside>

    <div class="flex flex-col gap-8">
      <header>
        <p class="eyebrow rise">{i18n.t('nav.about')}</p>
        <h1 class="text-grad rise mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
          {i18n.t('about.title')}
        </h1>
        <p
          class="rise rise-1 mt-5 max-w-2xl text-lg leading-8 text-second-600 dark:text-second-300"
        >
          {i18n.t('about.lead')}
        </p>
      </header>

      <ul class="rise rise-2 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {#each [0, 1, 2] as n (n)}
          <li class="glass flex flex-col gap-2 rounded-3xl p-5">
            <span class="icon-tile text-sm">{n + 1}</span>
            <h2 class="mt-1 text-lg font-extrabold text-second-900 dark:text-white">
              {i18n.t(`about.principles.${n}.title`)}
            </h2>
            <p class="text-[15px] leading-7 text-second-600 dark:text-second-300">
              {i18n.t(`about.principles.${n}.desc`)}
            </p>
          </li>
        {/each}
      </ul>

      <div class="rise rise-3">
        <Card title={i18n.t('about.now.title')}>
          {#snippet icon()}<ClockIcon aria-hidden="true" />{/snippet}
          <p>
            {nowParts[0]}<a
              href={GGJ_URL}
              target="_blank"
              rel="noopener noreferrer"
              class="font-semibold text-prime-600 underline-offset-4 hover:underline dark:text-prime-300"
            >
              {i18n.t('about.now.ggj')}
            </a>{nowParts[1]}
          </p>
          <p class="mt-2 text-sm text-second-600 dark:text-second-300">
            {i18n.t('about.now.updated', { date: i18n.formatDate(NOW_UPDATED) })}
          </p>
        </Card>
      </div>

      <div class="rise rise-4">
        <Card title={i18n.t('about.journey.title')}>
          {#snippet icon()}<MapIcon aria-hidden="true" />{/snippet}
          <div class="flex flex-col gap-6">
            <div
              class="flex flex-wrap gap-2"
              role="group"
              aria-label={i18n.t('about.journey.title')}
            >
              {#each filters as f (f)}
                <button
                  type="button"
                  class={['pill min-h-9 px-3.5 text-sm', filter === f && 'pill-active']}
                  aria-pressed={filter === f}
                  onclick={() => (filter = f)}
                >
                  {i18n.t(`about.journey.${f}`)}
                </button>
              {/each}
            </div>
            <Timeline {events} />
          </div>
        </Card>
      </div>
    </div>
  </div>

  <section id="tools" class="flex scroll-mt-24 flex-col gap-y-5">
    <h2 class="flex items-center gap-3 text-2xl font-extrabold text-second-900 dark:text-white">
      <span class="icon-tile"><WrenchScrewdriverIcon aria-hidden="true" /></span>
      <span>{i18n.t('about.tools_title')}</span>
    </h2>
    <p class="max-w-2xl text-[15px] leading-7 text-second-600 dark:text-second-300">
      {toolsParts[0]}<a
        href={site.hosting}
        target="_blank"
        rel="noopener noreferrer"
        class="font-semibold text-prime-600 underline-offset-4 hover:underline dark:text-prime-300"
      >
        schaut.app
      </a>{toolsParts[1]}
    </p>
    <ToolGroups />
  </section>
</div>

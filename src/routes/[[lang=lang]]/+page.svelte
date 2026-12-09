<script lang="ts">
  import { page } from '$app/state';
  import SeoHead from '#lib/components/SeoHead.svelte';
  import Avatar from '#lib/components/Avatar.svelte';
  import Typewriter from '#lib/components/Typewriter.svelte';
  import Socials from '#lib/components/social/Socials.svelte';
  import Card from '#lib/components/Card.svelte';
  import Contact from '#lib/components/Contact.svelte';
  import DonateModal from '#lib/components/DonateModal.svelte';
  import NewsletterForm from '#lib/components/NewsletterForm.svelte';
  import HighlightCard from '#lib/components/HighlightCard.svelte';
  import { getI18n } from '#lib/i18n/context.svelte.ts';
  import ChatBubbleLeftIcon from '~icons/heroicons/chat-bubble-left';
  import SparklesIcon from '~icons/heroicons/sparkles';
  import ArrowTopRightOnSquareIcon from '~icons/heroicons/arrow-top-right-on-square';
  import SquaresPlusIcon from '~icons/heroicons/squares-plus';
  import UserIcon from '~icons/heroicons/user';
  import PencilSquareIcon from '~icons/heroicons/pencil-square';
  import ArrowRightIcon from '~icons/heroicons/arrow-right';

  let { data, form } = $props();
  const i18n = getI18n();

  let donateOpen = $derived(/\/donate$/.test(page.url.pathname));

  const slogans = $derived(Array.from({ length: 6 }, (_, i) => i18n.t(`home.intro.slogans.${i}`)));

  const explore = $derived([
    {
      title: i18n.t('home.explore.projects'),
      desc: i18n.t('home.explore.projects_desc'),
      link: i18n.t('home.explore.projects_count', { count: data.counts.projects }),
      href: i18n.path('/projects'),
      icon: SquaresPlusIcon,
    },
    {
      title: i18n.t('home.explore.about'),
      desc: i18n.t('home.explore.about_desc'),
      link: i18n.t('home.explore.about_link'),
      href: i18n.path('/about'),
      icon: UserIcon,
    },
    {
      title: i18n.t('home.explore.articles'),
      desc: i18n.t('home.explore.articles_desc'),
      link: i18n.t('home.explore.articles_count', {
        articles: data.counts.articles,
        tags: data.counts.tags,
      }),
      href: i18n.path('/articles'),
      icon: PencilSquareIcon,
    },
  ]);
</script>

<SeoHead />

<div class="flex flex-col gap-y-14 sm:gap-y-16">
  <section
    id="intro"
    class="flex flex-col items-center gap-8 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-12 sm:text-left"
  >
    <Avatar class="rise rise-1 sm:order-2" />
    <div class="flex min-w-0 flex-1 flex-col items-center gap-y-4 sm:items-start">
      <h1 class="text-grad rise rise-1 text-4xl font-extrabold tracking-tight sm:text-6xl">
        {i18n.t('home.intro.my_name')}
      </h1>
      {#key i18n.locale}
        <p
          class="rise rise-2 font-display text-xl font-semibold text-prime-600 sm:text-2xl dark:text-prime-300"
        >
          <Typewriter strings={slogans} />
        </p>
      {/key}
      <p class="rise rise-3 max-w-xl text-lg leading-8 text-second-600 dark:text-second-300">
        {i18n.t('home.intro.bio')}
      </p>
      <div class="rise rise-4 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
        <a class="btn btn-primary" href={i18n.path('/projects')}>
          {i18n.t('home.intro.cta_projects')}
          <ArrowRightIcon class="h-5 w-5" aria-hidden="true" />
        </a>
        <a class="btn btn-ghost" href={i18n.path('/about')}>{i18n.t('home.intro.cta_about')}</a>
      </div>
      <Socials class="rise rise-5 justify-center sm:justify-start" />
    </div>
  </section>

  <section id="now" class="flex flex-col gap-y-5">
    <h2 class="flex items-center gap-3 text-2xl font-extrabold text-second-900 dark:text-white">
      <span class="icon-tile"><SparklesIcon aria-hidden="true" /></span>
      <span>{i18n.t('home.now.title')}</span>
    </h2>
    <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
      {#if data.latest}
        <HighlightCard
          eyebrow={i18n.t('home.now.latest_article')}
          title={data.latest.title}
          description={data.latest.description}
          cover={data.latest.cover}
          squareCover
          href={i18n.path(data.latest.path)}
          badges={[
            ...data.latest.tags,
            i18n.t('articles.reading_time', { minutes: data.latest.readingMinutes }),
            ...(data.latest.date ? [i18n.formatDate(data.latest.date)] : []),
          ]}
        />
      {/if}
      {#if data.featured}
        <HighlightCard
          eyebrow={i18n.t('home.now.featured_project')}
          title={data.featured.title}
          description={data.featured.summary}
          cover={data.featured.cover}
          href={i18n.path(data.featured.path)}
          badges={[
            i18n.t(`projects.filter.${data.featured.kind}`),
            `${data.featured.from} – ${data.featured.to ?? i18n.t('common.today')}`,
          ]}
        />
      {/if}
    </div>
  </section>

  <section id="explore" class="flex flex-col gap-y-5">
    <h2 class="flex items-center gap-3 text-2xl font-extrabold text-second-900 dark:text-white">
      <span class="icon-tile"><ArrowTopRightOnSquareIcon aria-hidden="true" /></span>
      <span>{i18n.t('home.explore.title')}</span>
    </h2>
    <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
      {#each explore as tile (tile.href)}
        <a
          href={tile.href}
          class="glass glass-hover flex flex-col gap-4 rounded-3xl p-6 text-second-700 dark:text-second-200"
        >
          <span class="icon-tile"><tile.icon aria-hidden="true" /></span>
          <h3 class="text-xl font-extrabold text-second-900 dark:text-white">{tile.title}</h3>
          <p class="text-[15px] leading-7">{tile.desc}</p>
          <span
            class="mt-auto inline-flex items-center gap-1.5 text-sm font-extrabold text-prime-600 dark:text-prime-300"
          >
            {tile.link}
            <ArrowRightIcon class="h-4 w-4" aria-hidden="true" />
          </span>
        </a>
      {/each}
    </div>
  </section>

  <div class="grid grid-cols-1 gap-8 md:grid-cols-2">
    <section id="contact" class="flex">
      <Card title={i18n.t('home.contact.title')} class="w-full">
        {#snippet icon()}<ChatBubbleLeftIcon aria-hidden="true" />{/snippet}
        <Contact {form} />
      </Card>
    </section>
    <section id="newsletter" class="flex">
      <NewsletterForm compact class="w-full" />
    </section>
  </div>
</div>
<DonateModal bind:open={donateOpen} />

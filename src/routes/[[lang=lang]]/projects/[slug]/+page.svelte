<script lang="ts">
  import SeoHead from '#lib/components/SeoHead.svelte';
  import Article from '#lib/components/article/Article.svelte';
  import Badge from '#lib/components/Badge.svelte';
  import Card from '#lib/components/Card.svelte';
  import ToolChips from '#lib/components/tools/ToolChips.svelte';
  import Highlights from '#lib/components/project/Highlights.svelte';
  import ArticleList from '#lib/components/project/ArticleList.svelte';
  import { getI18n } from '#lib/i18n/context.svelte.ts';
  import { tagHref, tagSlug } from '#lib/tags.ts';
  import ArrowLeftIcon from '~icons/heroicons/arrow-left';
  import ArrowTopRightOnSquareIcon from '~icons/heroicons/arrow-top-right-on-square';
  import InformationCircleIcon from '~icons/heroicons/information-circle';
  import WrenchScrewdriverIcon from '~icons/heroicons/wrench-screwdriver';
  import NewspaperIcon from '~icons/heroicons/newspaper';
  import LinkIcon from '~icons/heroicons/link';

  let { data } = $props();
  const i18n = getI18n();
  const p = $derived(data.project);
  const period = $derived(`${p.from} – ${p.to ?? i18n.t('common.today')}`);
  const external = (href: string) => /^https?:\/\//.test(href);
</script>

<SeoHead title={p.title} description={p.summary} image={p.cover} />

<a href={i18n.path('/projects')} class="pill mb-8">
  <ArrowLeftIcon class="h-4 w-4" aria-hidden="true" />
  {i18n.t('projects.back')}
</a>

<header class="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
  <div class="flex flex-col gap-4">
    <p class="eyebrow rise">
      {i18n.t('projects.project')} · {period}{#if p.role}
        · {p.role}{/if}
    </p>
    <h1 class="text-grad rise text-4xl font-extrabold tracking-tight sm:text-5xl">{p.title}</h1>
    <p class="rise rise-1 max-w-2xl text-lg leading-8 text-second-600 dark:text-second-300">
      {p.summary}
    </p>
    {#if p.links.length}
      <div class="rise rise-2 flex flex-wrap gap-2">
        {#each p.links as link, i (link.href)}
          <a
            href={link.href}
            target={external(link.href) ? '_blank' : undefined}
            rel={external(link.href) ? 'noopener noreferrer' : undefined}
            class={['btn min-h-10 px-4 text-sm', i === 0 ? 'btn-primary' : 'btn-ghost']}
          >
            {link.label}
            <ArrowTopRightOnSquareIcon class="h-4 w-4" aria-hidden="true" />
          </a>
        {/each}
      </div>
    {/if}
  </div>
  {#if p.cover}
    <img
      src={p.cover}
      alt="{p.title} cover"
      width="1200"
      height="675"
      class="glass rise rise-1 aspect-video w-full rounded-3xl object-cover p-2"
    />
  {/if}
</header>

<div
  class="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-start"
>
  <div class="flex min-w-0 flex-col gap-8">
    <div class="glass rounded-3xl p-6 sm:p-8">
      <Article class="prose-base lg:prose-lg">
        <!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted, repo-owned markdown -->
        {@html p.html}
      </Article>
    </div>
    {#if p.highlights.length}
      <section class="flex flex-col gap-5">
        <h2 class="text-2xl font-extrabold text-second-900 dark:text-white">
          {i18n.t('projects.highlights')}
        </h2>
        <Highlights highlights={p.highlights} />
      </section>
    {/if}
  </div>

  <aside class="flex flex-col gap-6">
    <Card title={i18n.t('projects.facts')}>
      {#snippet icon()}<InformationCircleIcon aria-hidden="true" />{/snippet}
      <dl class="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2 text-[15px]">
        {#if p.role}
          <dt class="font-bold text-second-600 dark:text-second-300">{i18n.t('projects.role')}</dt>
          <dd>{p.role}</dd>
        {/if}
        <dt class="font-bold text-second-600 dark:text-second-300">{i18n.t('projects.period')}</dt>
        <dd class="tabular-nums">{period}</dd>
        <dt class="font-bold text-second-600 dark:text-second-300">
          {i18n.t('projects.status_label')}
        </dt>
        <dd><Badge content={i18n.t(`projects.status.${p.status}`)} /></dd>
      </dl>
    </Card>

    {#if p.tools.length}
      <Card title={i18n.t('projects.tools')}>
        {#snippet icon()}<WrenchScrewdriverIcon aria-hidden="true" />{/snippet}
        <ToolChips ids={p.tools} />
      </Card>
    {/if}

    <Card title={i18n.t('projects.articles')}>
      {#snippet icon()}<NewspaperIcon aria-hidden="true" />{/snippet}
      <ArticleList articles={data.articles} />
      {#each p.articleTags as tag (tag)}
        <a
          href={i18n.path(tagHref(tagSlug(tag)))}
          class="mt-4 inline-flex text-sm font-extrabold text-prime-600 dark:text-prime-300"
        >
          {i18n.t('projects.articles_all', { tag })} →
        </a>
      {/each}
    </Card>

    {#if data.related.length}
      <Card title={i18n.t('projects.related')}>
        {#snippet icon()}<LinkIcon aria-hidden="true" />{/snippet}
        <div class="flex flex-wrap gap-2">
          {#each data.related as r (r.slug)}
            <Badge content={r.title} href={i18n.path(r.path)} />
          {/each}
        </div>
      </Card>
    {/if}
  </aside>
</div>

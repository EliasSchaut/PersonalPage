<script lang="ts">
  import SeoHead from '#lib/components/SeoHead.svelte';
  import Article from '#lib/components/article/Article.svelte';
  import Toc from '#lib/components/article/Toc.svelte';
  import PrevNext from '#lib/components/article/PrevNext.svelte';
  import Badge from '#lib/components/Badge.svelte';
  import NewsletterForm from '#lib/components/NewsletterForm.svelte';
  import { getI18n } from '#lib/i18n/context.svelte.ts';
  import { tagHref, tagSlug } from '#lib/tags.ts';
  import ArrowLeftIcon from '~icons/heroicons/arrow-left';

  let { data } = $props();
  const i18n = getI18n();
  const a = $derived(data.article);
  const hasToc = $derived(a.toc.length > 1);
</script>

<SeoHead
  title={a.title}
  description={a.description}
  image={a.cover}
  type="article"
  publishedTime={a.date}
  tags={a.tags}
/>

<a href={i18n.path('/articles')} class="pill mb-8">
  <ArrowLeftIcon class="h-4 w-4" aria-hidden="true" />
  {i18n.t('articles.back_to_articles')}
</a>

<div class={[hasToc && 'lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start lg:gap-10']}>
  {#if hasToc}
    <aside class="hidden lg:sticky lg:top-24 lg:block">
      <Toc toc={a.toc} variant="sidebar" />
    </aside>
  {/if}

  <div class={['min-w-0', hasToc ? 'lg:max-w-3xl' : 'mx-auto lg:max-w-3xl']}>
    <Article>
      <header class="not-prose mb-10">
        <div
          class="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-second-600 dark:text-second-300"
        >
          {#if a.date}
            <time datetime={a.date}>{i18n.formatDate(a.date)}</time>
          {/if}
          <span>{i18n.t('articles.reading_time', { minutes: a.readingMinutes })}</span>
          <span class="flex flex-1 flex-wrap justify-end gap-1.5">
            {#each a.tags as tag (tag)}
              <Badge content={tag} href={i18n.path(tagHref(tagSlug(tag)))} />
            {/each}
          </span>
        </div>
        <h1 class="text-grad mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          {a.title}
        </h1>
        {#if a.description}
          <p class="mt-4 text-xl text-second-600 dark:text-second-300">{a.description}</p>
        {/if}
        {#if a.cover}
          <img
            src={a.cover}
            alt="{a.title} cover"
            class="glass mx-auto mt-8 w-full max-w-md rounded-3xl p-2"
            width="512"
            height="512"
          />
        {/if}
      </header>

      <div class="lg:hidden"><Toc toc={a.toc} /></div>

      <!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted, repo-owned markdown -->
      {@html a.html}

      <PrevNext prev={data.prev} next={data.next} />
    </Article>

    <div class="mt-16">
      <NewsletterForm compact />
    </div>
  </div>
</div>

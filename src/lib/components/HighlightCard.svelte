<script lang="ts">
  import Badge from './Badge.svelte';

  /** Teaser card with a stretched link; used on the home page for the latest article / project. */
  let {
    eyebrow,
    title,
    description,
    cover,
    href,
    badges = [],
    squareCover = false,
  }: {
    eyebrow: string;
    title: string;
    description: string;
    cover?: string;
    href: string;
    badges?: string[];
    /** Square artwork (article covers): shown whole on a blurred backdrop instead of cropped to 16:9. */
    squareCover?: boolean;
  } = $props();
</script>

<article class="glass glass-hover group relative flex flex-col gap-4 rounded-3xl p-5">
  <span class="eyebrow">{eyebrow}</span>
  {#if cover && squareCover}
    <div
      class="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl p-[5%]"
    >
      <img
        src={cover}
        alt=""
        aria-hidden="true"
        loading="lazy"
        class="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl"
      />
      <img
        src={cover}
        alt=""
        width="320"
        height="320"
        loading="lazy"
        class="relative aspect-square h-full w-auto rounded-2xl shadow-xl transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  {:else if cover}
    <img
      src={cover}
      alt=""
      width="640"
      height="360"
      loading="lazy"
      class="aspect-video w-full rounded-2xl object-cover transition-transform duration-300 group-hover:scale-[1.02]"
    />
  {/if}
  <h3 class="text-xl font-extrabold text-second-900 dark:text-white">
    <a {href} class="after:absolute after:inset-0 after:rounded-3xl">{title}</a>
  </h3>
  {#if description}
    <p class="line-clamp-3 text-base leading-7 text-second-700 dark:text-second-200">
      {description}
    </p>
  {/if}
  {#if badges.length}
    <div class="mt-auto flex flex-wrap gap-1.5">
      {#each badges as badge (badge)}
        <Badge content={badge} />
      {/each}
    </div>
  {/if}
</article>

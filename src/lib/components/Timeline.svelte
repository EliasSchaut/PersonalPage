<script lang="ts">
  export interface TimelineEvent {
    time: string;
    title: string;
    desc?: string;
  }

  let { events }: { events: TimelineEvent[] } = $props();
</script>

<ol class="flex flex-col gap-5">
  {#each events as event (event.title + event.time)}
    <li class="grid gap-x-5 gap-y-1 sm:grid-cols-[6.5rem_minmax(0,1fr)]">
      <time
        class="text-[14px] font-bold text-second-600 tabular-nums sm:pt-0.5 sm:text-right dark:text-second-300"
      >
        {event.time}
      </time>
      <div class="flex min-w-0 flex-col gap-y-1">
        <p class="font-bold text-second-900 dark:text-white">{event.title}</p>
        {#if event.desc}
          <p class="text-[15px] text-second-600 dark:text-second-300">{event.desc}</p>
        {/if}
      </div>
    </li>
  {/each}
</ol>

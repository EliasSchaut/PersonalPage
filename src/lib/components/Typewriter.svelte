<script lang="ts">
  import { onMount, untrack } from 'svelte';

  /**
   * Cycles through `strings`. The first string is rendered on the server and only deleted on
   * the first pass, never typed again, so the hero reads immediately. Pauses while off-screen
   * and stays static when the visitor prefers reduced motion.
   */
  let {
    strings,
    initDelay = 500,
    typeSpeed = 28,
    deleteSpeed = 14,
    pause = 1400,
    loop = true,
    class: className = '',
  }: {
    strings: string[];
    initDelay?: number;
    typeSpeed?: number;
    deleteSpeed?: number;
    pause?: number;
    loop?: boolean;
    class?: string;
  } = $props();

  let text = $state(untrack(() => strings[0] ?? ''));
  let running = $state(false);
  let el = $state<HTMLSpanElement>();

  onMount(() => {
    if (strings.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let visible = true;
    let cancelled = false;
    let wake: (() => void) | undefined;
    const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
    const waitVisible = () => (visible ? Promise.resolve() : new Promise<void>((r) => (wake = r)));
    const chars = (s: string) => [...s];

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake?.();
    });
    if (el) observer.observe(el);

    (async () => {
      await sleep(initDelay);
      let i = 0;
      while (!cancelled) {
        await waitVisible();
        // delete the current string
        const current = chars(text);
        while (current.length && !cancelled) {
          current.pop();
          text = current.join('');
          await sleep(deleteSpeed);
        }
        i = (i + 1) % strings.length;
        if (i === 0 && !loop) {
          text = strings[0];
          break;
        }
        // type the next one
        const next = chars(strings[i]);
        running = true;
        for (let n = 1; n <= next.length && !cancelled; n++) {
          await waitVisible();
          text = next.slice(0, n).join('');
          await sleep(typeSpeed);
        }
        running = false;
        await sleep(pause);
      }
    })();

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  });
</script>

<span bind:this={el} class={className}>
  {text}<span
    class={[
      'ml-0.5 inline-block h-[1em] w-0.5 translate-y-[0.15em] bg-current',
      !running && 'animate-blink',
    ]}
    aria-hidden="true"
  ></span>
</span>

<!--
  Steps (`::steps` around an ordered list), stitched down the margin as a
  binding is sewn: each number a station on one thread.
-->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { Attachment } from 'svelte/attachments'

  import { motion, reducedMotion } from '#lib/motion/gsap.ts'

  let { children }: { children?: Snippet } = $props()

  const sew: Attachment<HTMLElement> = (node) => {
    if (reducedMotion()) return
    const { gsap } = motion()
    const thread = node.querySelector('.thread')
    const tween = gsap.fromTo(
      thread,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: node,
          start: 'top 70%',
          end: 'bottom 60%',
          scrub: 0.6,
        },
      },
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }
</script>

<div class="steps" {@attach sew}>
  <span class="thread" aria-hidden="true"></span>
  {@render children?.()}
</div>

<style>
  .steps {
    position: relative;
    margin: 2em 0;
  }

  .thread {
    position: absolute;
    top: 0.6em;
    bottom: 0.6em;
    left: 1.05rem;
    width: 0;
    border-left: 1.5px dashed var(--halo-muted);
    transform-origin: top;
  }

  .steps :global(ol) {
    counter-reset: step;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .steps :global(ol > li) {
    position: relative;
    counter-increment: step;
    padding: 0 0 1.6em 3.4rem;
  }

  .steps :global(ol > li::before) {
    content: counter(step, lower-roman);
    position: absolute;
    left: 0;
    top: -0.05em;
    display: grid;
    place-items: center;
    width: 2.1rem;
    height: 2.1rem;
    border: 1px solid var(--halo-muted);
    border-radius: 50%;
    background: var(--ground);
    font-style: italic;
    font-size: 0.95em;
    color: var(--halo);
  }
</style>

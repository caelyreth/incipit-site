<!--
  One formula, written two ways. Its source is TeX or Typst, whichever you
  pick; the letters run from one to the other, and what is set beneath
  never changes.
-->
<script lang="ts">
  import 'katex/dist/katex.min.css'
  import katex from 'katex'
  import type { Attachment } from 'svelte/attachments'

  import { motion, reducedMotion } from '#lib/motion/gsap.ts'

  const sources = {
    tex: String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`,
    typst: 'integral_0^infinity e^(-x^2) dif x = sqrt(pi) / 2',
  } as const

  type Syntax = keyof typeof sources

  let syntax = $state<Syntax>('tex')
  let source = $state<HTMLElement>()

  const set = katex.renderToString(sources.tex, {
    displayMode: true,
    output: 'html',
    throwOnError: false,
  })

  function write(next: Syntax) {
    if (next === syntax) return
    syntax = next
    if (!source) return
    if (reducedMotion()) {
      source.textContent = sources[next]
      return
    }
    const { gsap } = motion()
    gsap.to(source, {
      duration: 1.1,
      ease: 'none',
      scrambleText: {
        text: sources[next],
        chars: '\\^_{}()=+-/abcdefghijklmnopqrstuvwxyz',
        speed: 0.6,
        revealDelay: 0.15,
      },
    })
  }

  const rise: Attachment<HTMLElement> = (node) => {
    if (reducedMotion()) return
    const { gsap } = motion()
    const tween = gsap.from(node.querySelectorAll('.katex-html > .base'), {
      opacity: 0,
      y: 18,
      filter: 'blur(6px)',
      duration: 1.2,
      stagger: 0.12,
      scrollTrigger: { trigger: node, start: 'top 75%', once: true },
    })
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }
</script>

<figure class="formula">
  <div class="source">
    <div class="tabs" role="radiogroup" aria-label="Syntax">
      {#each Object.keys(sources) as Syntax[] as option (option)}
        <button
          type="button"
          role="radio"
          aria-checked={syntax === option}
          onclick={() => write(option)}
        >
          {option === 'tex' ? 'TeX' : 'Typst'}
        </button>
      {/each}
    </div>
    <code>
      <span class="dollar">$$</span>
      <span bind:this={source}>{sources.tex}</span>
      <span class="dollar">$$</span>
    </code>
  </div>

  <div class="set" {@attach rise}>
    {@html set}
  </div>
</figure>

<style>
  .formula {
    display: grid;
    margin: 0;
    border: 1px solid var(--hairline);
    border-radius: 14px;
    background: var(--sheet);
    overflow: hidden;
  }

  .source {
    display: grid;
    gap: 1rem;
    padding: 1.2rem 1.4rem 1.3rem;
    border-bottom: 1px dashed var(--guide);
    background: color-mix(in srgb, var(--inset) 55%, transparent);
  }

  .tabs {
    display: flex;
    gap: 1.2rem;
  }

  .tabs button {
    position: relative;
    padding-bottom: 0.2rem;
    font-family: var(--font-ui);
    font-size: var(--step--1);
    color: var(--ink-faint);
  }

  .tabs button[aria-checked='true'] {
    color: var(--ink-strong);
  }

  .tabs button[aria-checked='true']::after {
    content: '';
    position: absolute;
    inset: auto 0 0;
    height: 1.5px;
    background: var(--halo);
  }

  code {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    min-height: 3.2em;
    font-size: clamp(0.78rem, 0.7rem + 0.3vw, 0.95rem);
    line-height: 1.6;
    color: var(--ink-strong);
    overflow-wrap: anywhere;
  }

  .dollar {
    color: var(--afterglow);
  }

  .set {
    padding: clamp(2rem, 5vw, 3.6rem) 1rem;
    font-size: clamp(1.2rem, 0.8rem + 1.6vw, 2.2rem);
    color: var(--ink-strong);
    overflow-x: auto;
  }

  .set :global(.katex-display) {
    margin: 0;
  }
</style>

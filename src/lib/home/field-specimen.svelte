<!--
  The field: every sheet as a card, set out in bands. A query types itself
  into the search; the cards that answer it gather into the first band and
  the rest step back. Choose a key yourself and the field answers that.
-->
<script lang="ts">
  import { tick } from 'svelte'
  import type { Attachment } from 'svelte/attachments'

  import { htmlLang, type Locale } from '#lib/i18n/locales.ts'
  import { motion, reducedMotion } from '#lib/motion/gsap.ts'

  import { cards, queries, type Card, type Query } from './field-data.ts'

  let {
    locale,
    labels,
  }: {
    locale: Locale
    labels: {
      search: string
      matches: string
      pinned: string
      others: string
    }
  } = $props()

  let query = $state<Query | null>(null)
  let typed = $state('')
  let field = $state<HTMLElement>()
  let auto = true
  let timer = 0

  interface Band {
    readonly id: string
    readonly label: string
    readonly cards: readonly Card[]
  }

  const bands = $derived.by((): Band[] => {
    if (query) {
      const { match } = query
      return [
        {
          id: 'matches',
          label: labels.matches,
          cards: cards.filter(match),
        },
        {
          id: 'rest',
          label: labels.others,
          cards: cards.filter((sheet) => !match(sheet)),
        },
      ]
    }
    const pinned = cards.filter((sheet) => sheet.pinned)
    const tags = [
      ...new Set(
        cards.filter((sheet) => !sheet.pinned).map((sheet) => sheet.tag),
      ),
    ]
    return [
      { id: 'pinned', label: labels.pinned, cards: pinned },
      ...tags.map((tag) => ({
        id: `tag-${tag ?? 'none'}`,
        label: tag ? `#${tag}` : '—',
        cards: cards.filter((sheet) => !sheet.pinned && sheet.tag === tag),
      })),
    ]
  })

  /**
   * Where each card and band label stands in the one flow of the field.
   */
  const order = $derived.by(() => {
    const at = new Map<string, number>()
    let index = 0
    for (const band of bands) {
      at.set(`band:${band.id}`, index)
      index += 1
      for (const sheet of band.cards) {
        at.set(sheet.id, index)
        index += 1
      }
    }
    return at
  })

  const resting = $derived(
    new Set(
      query
        ? cards
            .filter((sheet) => !query?.match(sheet))
            .map((sheet) => sheet.id)
        : [],
    ),
  )

  async function ask(next: Query | null) {
    if (!field) return
    const { Flip, ScrollTrigger } = motion()
    const state = Flip.getState(field.querySelectorAll('[data-card]'))
    query = next
    typed = next?.text ?? ''
    await tick()
    Flip.from(state, {
      duration: reducedMotion() ? 0 : 0.9,
      ease: 'expo.inOut',
      stagger: 0.015,
      nested: true,
      onComplete: () => ScrollTrigger.refresh(),
    })
  }

  function choose(next: Query | null) {
    auto = false
    clearTimeout(timer)
    void ask(next)
  }

  function type(text: string, done: () => void) {
    typed = ''
    let index = 0
    const step = () => {
      index += 1
      typed = text.slice(0, index)
      timer =
        index < text.length
          ? window.setTimeout(step, 70 + Math.random() * 50)
          : window.setTimeout(done, 380)
    }
    timer = window.setTimeout(step, 300)
  }

  function cycle(at: number) {
    if (!auto) return
    const next = queries[at % (queries.length + 1)] ?? null
    if (!next) {
      void ask(null)
      timer = window.setTimeout(() => cycle(at + 1), 2600)
      return
    }
    type(next.text, () => {
      void ask(next)
      timer = window.setTimeout(() => cycle(at + 1), 3400)
    })
  }

  const watch: Attachment<HTMLElement> = (node) => {
    if (reducedMotion()) return
    const observer = new IntersectionObserver(
      ([record]) => {
        if (!record?.isIntersecting) return
        observer.disconnect()
        timer = window.setTimeout(() => cycle(0), 900)
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }

  const relative = $derived(
    new Intl.RelativeTimeFormat(htmlLang[locale], { numeric: 'auto' }),
  )
</script>

<figure class="field" {@attach watch}>
  <div class="search">
    <span class="glass" aria-hidden="true"></span>
    <span class="query" class:empty={!typed}>
      {typed || labels.search}<i class="caret" aria-hidden="true"></i>
    </span>
  </div>

  <div class="keys" role="group" aria-label={labels.search}>
    {#each queries as option (option.text)}
      <button
        type="button"
        aria-pressed={query?.text === option.text}
        onclick={() => choose(query?.text === option.text ? null : option)}
      >
        {option.text}
      </button>
    {/each}
  </div>

  <div class="flow" bind:this={field}>
    {#each bands as band (band.id)}
      <p class="band label" style:order={order.get(`band:${band.id}`)}>
        {band.label}
      </p>
    {/each}
    {#each cards as sheet (sheet.id)}
      <article
        class="card"
        class:resting={resting.has(sheet.id)}
        data-card
        data-flip-id={sheet.id}
        style:order={order.get(sheet.id)}
        style:--hue={`var(--${sheet.hue})`}
      >
        <span class="pin" class:on={sheet.pinned} aria-hidden="true"></span>
        <h3>{sheet.title[locale]}</h3>
        <p class="meta">
          {#if sheet.tag}<span class="tag">#{sheet.tag}</span>{/if}
          <span>{relative.format(-sheet.days, 'day')}</span>
        </p>
        <p class="words">
          {sheet.words.toLocaleString(
            htmlLang[locale],
          )}{#if sheet.todo}<span class="todo">☐</span>{/if}
        </p>
      </article>
    {/each}
  </div>
</figure>

<style>
  .field {
    margin: 0;
    padding: clamp(1rem, 2.5vw, 1.6rem);
    border: 1px solid var(--hairline);
    border-radius: 16px;
    background: color-mix(in srgb, var(--inset) 55%, transparent);
  }

  .search {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    padding: 0.7rem 1rem;
    border: 1px solid var(--hairline);
    border-radius: 10px;
    background: var(--raised);
    font-family: var(--font-mono);
    font-size: 0.86rem;
    color: var(--ink-strong);
  }

  .glass {
    position: relative;
    width: 0.75rem;
    height: 0.75rem;
    border: 1.5px solid var(--ink-faint);
    border-radius: 50%;
  }

  .glass::after {
    content: '';
    position: absolute;
    right: -0.3rem;
    bottom: -0.25rem;
    width: 0.35rem;
    height: 1.5px;
    background: var(--ink-faint);
    rotate: 45deg;
  }

  .query.empty {
    font-family: var(--font-ui);
    color: var(--ink-faint);
  }

  .caret {
    display: inline-block;
    width: 1.5px;
    height: 1em;
    margin-left: 1px;
    background: var(--halo);
    vertical-align: -0.15em;
    animation: blink 1.1s steps(1) infinite;
  }

  @keyframes blink {
    50% {
      opacity: 0;
    }
  }

  .keys {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin: 0.8rem 0 1.2rem;
  }

  .keys button {
    padding: 0.25rem 0.6rem;
    border: 1px solid var(--hairline);
    border-radius: 6px;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: var(--ink-soft);
    transition:
      background-color var(--normal) var(--glide),
      color var(--normal),
      border-color var(--normal);
  }

  .keys button:hover {
    color: var(--ink-strong);
    border-color: var(--guide);
  }

  .keys button[aria-pressed='true'] {
    background: var(--halo-surface);
    border-color: var(--halo-muted);
    color: var(--ink-strong);
  }

  .flow {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  /* A band's name stands at its head, in the flow, as a tab would. */
  .band {
    align-self: stretch;
    display: grid;
    place-items: center;
    min-width: 2rem;
    margin: 0 0 0 0.6rem;
    padding: 0.6rem 0.35rem;
    border-right: 1px solid var(--guide);
    writing-mode: vertical-rl;
    rotate: 180deg;
    font-size: 0.62rem;
    animation: band var(--scene) var(--glide) both;
  }

  .band[style*='order: 0'] {
    margin-left: 0;
  }

  @keyframes band {
    from {
      opacity: 0;
    }
  }

  .card {
    position: relative;
    display: grid;
    align-content: start;
    gap: 0.3rem;
    width: clamp(8.5rem, 22%, 11rem);
    min-height: 6.4rem;
    padding: 0.75rem 0.85rem 0.7rem;
    border: 1px solid var(--hairline);
    border-top: 2px solid var(--hue);
    border-radius: 8px;
    background: var(--sheet);
    transition:
      opacity var(--scene) var(--glide),
      filter var(--scene) var(--glide);
  }

  @media (max-width: 40rem) {
    .card {
      width: calc(50% - 1.7rem);
    }
  }

  .card.resting {
    opacity: 0.38;
    filter: saturate(0.4);
  }

  .pin {
    position: absolute;
    top: 0.55rem;
    right: 0.6rem;
    width: 0.4rem;
    height: 0.4rem;
    border-radius: 50%;
  }

  .pin.on {
    background: var(--halo);
  }

  h3 {
    padding-right: 0.6rem;
    font-size: 0.98rem;
    line-height: 1.2;
    font-weight: 500;
  }

  .meta,
  .words {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    font-family: var(--font-ui);
    font-size: 0.7rem;
    color: var(--ink-faint);
  }

  .tag {
    color: var(--hue);
  }

  .words {
    margin-top: auto;
    font-variant-numeric: tabular-nums;
  }

  .todo {
    margin-left: auto;
    color: var(--ink-soft);
  }
</style>

<script lang="ts">
  import type { Attachment } from 'svelte/attachments'

  import PageMeta from '#lib/chrome/page-meta.svelte'
  import Chapter from '#lib/home/chapter.svelte'
  import Choice from '#lib/home/choice.svelte'
  import CjkSpecimen from '#lib/home/cjk-specimen.svelte'
  import FieldSpecimen from '#lib/home/field-specimen.svelte'
  import FormulaSpecimen from '#lib/home/formula-specimen.svelte'
  import Ledger from '#lib/home/ledger.svelte'
  import { journal, sheets } from '#lib/home/samples.ts'
  import ShapingSheet from '#lib/home/shaping-sheet.svelte'
  import TitlePage from '#lib/home/title-page.svelte'
  import { localize } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import { motion, reducedMotion } from '#lib/motion/gsap.ts'
  import { reveal } from '#lib/motion/reveal.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))

  let marks = $state<'shown' | 'hidden'>('shown')
  let typeset = $state(true)

  const closing: Attachment<HTMLElement> = (node) => {
    if (reducedMotion()) return
    const { gsap, SplitText } = motion()
    const line = node.querySelector('[data-close]')
    if (!line) return
    const split = SplitText.create(line, { type: 'chars', mask: 'chars' })
    const tween = gsap.from(split.chars, {
      yPercent: 110,
      duration: 1.1,
      stagger: 0.035,
      scrollTrigger: { trigger: node, start: 'top 75%', once: true },
    })
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
      split.revert()
    }
  }
</script>

<PageMeta locale={data.locale} />

<TitlePage locale={data.locale} />

<Chapter
  id="chapter-i"
  numeral="i"
  title={t.home.shaping.title}
  body={t.home.shaping.body}
>
  {#snippet controls()}
    <Choice
      label={t.home.shaping.marks}
      options={[
        { value: 'shown', label: t.home.shaping.shown },
        { value: 'hidden', label: t.home.shaping.hidden },
      ]}
      bind:value={marks}
      caption={marks === 'shown'
        ? t.home.shaping.shownCaption
        : t.home.shaping.hiddenCaption}
    />
  {/snippet}
  {#snippet specimen()}
    <ShapingSheet
      lines={sheets[data.locale]}
      group={journal[data.locale]}
      hidden={marks === 'hidden'}
    />
  {/snippet}
</Chapter>

<Chapter
  id="chapter-ii"
  numeral="ii"
  title={t.home.cjk.title}
  body={t.home.cjk.body}
  flip
>
  {#snippet controls()}
    <Choice
      label={t.home.cjk.typeset}
      options={[
        { value: 'set', label: t.home.cjk.typeset },
        { value: 'typed', label: t.home.cjk.typed },
      ]}
      bind:value={
        () => (typeset ? 'set' : 'typed'),
        (value) => (typeset = value === 'set')
      }
    />
  {/snippet}
  {#snippet specimen()}
    <CjkSpecimen
      bind:typeset
      labels={{
        spacing: t.home.cjk.spacing,
        punctuation: t.home.cjk.punctuation,
      }}
      count={t.home.cjk.count}
    />
  {/snippet}
</Chapter>

<Chapter
  id="chapter-iii"
  numeral="iii"
  title={t.home.field.title}
  body={t.home.field.body}
>
  {#snippet specimen()}
    <FieldSpecimen
      locale={data.locale}
      labels={{
        search: t.home.field.search,
        matches: t.home.field.matches,
        pinned: t.home.field.pinned,
        others: t.home.field.others,
      }}
    />
  {/snippet}
</Chapter>

<Chapter
  id="chapter-iv"
  numeral="iv"
  title={t.home.formulas.title}
  body={t.home.formulas.body}
  flip
>
  {#snippet specimen()}
    <FormulaSpecimen />
  {/snippet}
</Chapter>

<Chapter
  id="chapter-v"
  numeral="v"
  title={t.home.local.title}
  body={t.home.local.body}
>
  {#snippet specimen()}
    <Ledger locale={data.locale} verified={t.home.local.verified} />
  {/snippet}
</Chapter>

<section class="facts leaf">
  <ul class="wide" {@attach reveal({ selector: 'li', stagger: 0.12 })}>
    {#each t.home.local.facts as [head, line] (head)}
      <li>
        <h3>{head}</h3>
        <p>{line}</p>
      </li>
    {/each}
  </ul>
</section>

<section class="closing" {@attach closing}>
  <p class="close" data-close>{t.home.closing}</p>
  <a class="begin" href={localize('/download', data.locale)}>
    <span>{t.home.begin}</span>
    <span aria-hidden="true">→</span>
  </a>
</section>

<style>
  .facts ul {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2.5rem;
    margin: -4rem 0 0;
    padding: 0;
    list-style: none;
  }

  .facts li {
    padding-top: 1.1rem;
    border-top: 1px solid var(--guide);
  }

  .facts h3 {
    font-size: var(--step-1);
    font-style: italic;
  }

  .facts p {
    margin-top: 0.5rem;
    font-size: var(--step--1);
    color: var(--ink-soft);
  }

  .closing {
    display: grid;
    justify-items: center;
    gap: 2.4rem;
    padding: clamp(8rem, 18vw, 14rem) var(--gutter) 0;
    text-align: center;
  }

  .close {
    font-size: var(--step-5);
    font-weight: 300;
    font-style: italic;
    line-height: 1;
    letter-spacing: -0.04em;
    color: var(--ink-strong);
    font-variation-settings: 'opsz' 72;
  }

  .begin {
    display: inline-flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0.85rem 1.4rem 0.85rem 1.6rem;
    border-radius: 999px;
    background: var(--ink-strong);
    color: var(--ground);
    font-family: var(--font-ui);
    font-weight: 600;
    text-decoration: none;
    transition:
      gap var(--panel) var(--settle),
      background-color var(--normal) var(--glide);
  }

  .begin:hover {
    gap: 1.3rem;
    color: var(--ground);
    background: var(--halo-strong);
  }

  @media (max-width: 52rem) {
    .facts ul {
      grid-template-columns: 1fr;
      margin-top: 0;
    }
  }
</style>

<!--
  A type specimen for CJK: two lines, as typed and as Incipit sets them. The
  space where CJK meets Latin opens, a comma and a full stop turn full
  width, and each change is marked beneath, as a proof is marked up.
-->
<script lang="ts">
  import type { Attachment } from 'svelte/attachments'

  import { reducedMotion } from '#lib/motion/gsap.ts'

  type Piece =
    | { readonly kind: 'text'; readonly text: string }
    | { readonly kind: 'gap' }
    | {
        readonly kind: 'punct'
        readonly typed: string
        readonly set: string
      }

  const text = (value: string): Piece => ({ kind: 'text', text: value })
  const gap: Piece = { kind: 'gap' }
  const punct = (typed: string, set: string): Piece => ({
    kind: 'punct',
    typed,
    set,
  })

  const specimens: { lang: string; pieces: Piece[] }[] = [
    {
      lang: 'zh-Hans',
      pieces: [
        text('Incipit'),
        gap,
        text('是一个写作应用'),
        punct(',', '，'),
        text('中文遇上'),
        gap,
        text('English'),
        gap,
        text('时自动留白'),
        punct('.', '。'),
      ],
    },
    {
      lang: 'ja',
      pieces: [
        text('Incipit'),
        gap,
        text('で日本語と'),
        gap,
        text('English'),
        gap,
        text('を一緒に書く'),
        punct('.', '。'),
      ],
    },
  ]

  let {
    typeset = $bindable(true),
    labels,
    count,
  }: {
    typeset?: boolean
    labels: { spacing: string; punctuation: string }
    count: string
  } = $props()

  const all = specimens
    .flatMap((specimen) =>
      specimen.pieces.map((piece) =>
        piece.kind === 'text' ? piece.text : '',
      ),
    )
    .join(' ')
  const cjk = all.match(
    /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu,
  )
  const words = all.match(/[A-Za-z]+/g)
  const tally = $derived(
    count
      .replace('{words}', String(words?.length ?? 0))
      .replace('{cjk}', String(cjk?.length ?? 0)),
  )

  const watch: Attachment<HTMLElement> = (node) => {
    if (reducedMotion()) return
    typeset = false
    const observer = new IntersectionObserver(
      ([record]) => {
        if (!record?.isIntersecting) return
        observer.disconnect()
        setTimeout(() => (typeset = true), 1300)
      },
      { threshold: 0.6 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
    }
  }
</script>

<figure class="specimen" class:typeset {@attach watch}>
  {#each specimens as specimen (specimen.lang)}
    <p class="line" lang={specimen.lang}>
      {#each specimen.pieces as piece, index (index)}
        {#if piece.kind === 'text'}
          <span>{piece.text}</span>
        {:else if piece.kind === 'gap'}
          <span class="gap" aria-hidden="true"><i></i></span>
        {:else}
          <span class="punct">
            <span class="typed">{piece.typed}</span>
            <span class="set">{piece.set}</span>
          </span>
        {/if}
      {/each}
    </p>
  {/each}

  <figcaption>
    <span class="key"><i class="key-gap"></i>{labels.spacing}</span>
    <span class="key"><i class="key-punct"></i>{labels.punctuation}</span>
    <span class="tally label">{tally}</span>
  </figcaption>
</figure>

<style>
  .specimen {
    margin: 0;
    padding: clamp(1.8rem, 4vw, 3rem) 0;
    border-block: 1px solid var(--guide);
  }

  .line {
    font-size: clamp(1.7rem, 1rem + 2.6vw, 3.1rem);
    line-height: 1.5;
    color: var(--ink-strong);
    letter-spacing: 0.01em;
    text-autospace: no-autospace;
  }

  .line:lang(zh-Hans) {
    font-family: 'Newsreader Variable', 'Noto Serif SC Variable', serif;
  }

  .line:lang(ja) {
    font-family: 'Newsreader Variable', 'Noto Serif JP Variable', serif;
  }

  .line + .line {
    margin-top: 1.2rem;
  }

  .gap {
    position: relative;
    display: inline-block;
    width: 0;
    height: 1em;
    vertical-align: middle;
    transition: width var(--scene) var(--settle);
  }

  .typeset .gap {
    width: 0.25em;
  }

  .gap i {
    position: absolute;
    left: 50%;
    bottom: -0.32em;
    translate: -50% 0;
    opacity: 0;
    transition: opacity var(--scene) var(--glide) 120ms;
  }

  .gap i {
    width: 0.32em;
    height: 0.16em;
    border: 1.5px solid var(--halo);
    border-top: 0;
    border-radius: 0 0 0.2em 0.2em;
  }

  .punct {
    display: inline-grid;
  }

  .punct > span {
    grid-area: 1 / 1;
    transition:
      opacity var(--panel) var(--glide),
      translate var(--scene) var(--settle);
  }

  .punct .set {
    opacity: 0;
    translate: 0 -0.3em;
  }

  .typeset .punct .set {
    opacity: 1;
    translate: 0 0;
  }

  .typeset .punct .typed {
    opacity: 0;
    translate: 0 0.3em;
  }

  .typeset .punct .set {
    color: var(--afterglow);
  }

  .typeset i {
    opacity: 1;
  }

  figcaption {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem 1.8rem;
    margin-top: 2.2rem;
    font-family: var(--font-ui);
    font-size: var(--step--1);
    color: var(--ink-soft);
  }

  .key {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
  }

  .key-gap {
    width: 0.9rem;
    height: 0.4rem;
    border: 1.5px solid var(--halo);
    border-top: 0;
    border-radius: 0 0 0.3rem 0.3rem;
  }

  .key-punct {
    width: 0.4rem;
    height: 0.4rem;
    border-radius: 50%;
    background: var(--afterglow);
  }

  .tally {
    margin-left: auto;
  }
</style>

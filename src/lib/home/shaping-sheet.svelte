<!--
  A sheet writing itself. Each character comes as a keystroke would; a
  heading is a heading once its `# ` is typed, a phrase is italic once its
  closing asterisk is. Marks shown, they stay in sight, dimmed; hidden, only
  the formatting shows. The look never depends on where the caret is.
-->
<script lang="ts">
  import type { Attachment } from 'svelte/attachments'

  import { reducedMotion } from '#lib/motion/gsap.ts'

  import type { Run, SampleLine } from './samples.ts'

  let {
    lines,
    group,
    hidden,
  }: { lines: readonly SampleLine[]; group: string; hidden: boolean } =
    $props()

  const total = $derived(
    lines.reduce(
      (sum, line) =>
        sum + line.runs.reduce((count, run) => count + run.text.length, 0),
      0,
    ),
  )
  let typed = $state(0)
  let timer = 0

  /**
   * Where each run starts, counted in characters from the sheet's top.
   */
  const starts = $derived.by(() => {
    let at = 0
    return lines.map((line) =>
      line.runs.map((run) => {
        const start = at
        at += run.text.length
        return start
      }),
    )
  })

  function shown(start: number, run: Run) {
    return run.text.slice(0, Math.max(0, typed - start))
  }

  /**
   * Where each line's formatting takes hold: after its leading mark for the
   * line, after each group's closing mark for the group's runs.
   */
  const holds = $derived(
    lines.map((line, index) => {
      const lineStarts = starts[index] ?? []
      const ends = new Map<number, number>()
      line.runs.forEach((run, at) => {
        const end = (lineStarts[at] ?? 0) + run.text.length
        if (run.group !== undefined) ends.set(run.group, end)
      })
      const opened = (lineStarts[0] ?? 0) + (line.runs[0]?.text.length ?? 0)
      return { ends, opened }
    }),
  )

  function closed(lineIndex: number, run: Run) {
    if (run.group === undefined) return true
    return typed >= (holds[lineIndex]?.ends.get(run.group) ?? 0)
  }

  function lineStarted(lineIndex: number) {
    return typed >= (holds[lineIndex]?.opened ?? 0)
  }

  function pause(character: string | undefined) {
    if (character === undefined) return 0
    if (/[.。,，、]/.test(character)) return 260
    return 34 + Math.random() * 46
  }

  function characterAt(index: number) {
    let at = 0
    for (const line of lines) {
      for (const run of line.runs) {
        if (index < at + run.text.length) return run.text[index - at]
        at += run.text.length
      }
    }
    return undefined
  }

  function tick() {
    if (typed >= total) return
    typed += 1
    const lineEnd = starts.some((runs) => runs[0] === typed)
    timer = window.setTimeout(
      tick,
      lineEnd ? 520 : pause(characterAt(typed)),
    )
  }

  function replay() {
    clearTimeout(timer)
    typed = 0
    timer = window.setTimeout(tick, 400)
  }

  const watch: Attachment<HTMLElement> = (node) => {
    if (reducedMotion()) {
      typed = total
      return
    }
    const observer = new IntersectionObserver(
      ([record]) => {
        if (record?.isIntersecting) {
          observer.disconnect()
          timer = window.setTimeout(tick, 600)
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }
</script>

<figure class="sheet" class:hidden {@attach watch}>
  <figcaption class="crumb">
    <span class="dot" aria-hidden="true"></span>
    <span>{group}</span>
    <span class="sep" aria-hidden="true">/</span>
    <span class="here">{lines[0]?.runs[1]?.text}</span>
    <button
      type="button"
      class="again"
      onclick={replay}
      aria-label="Replay"
    >
      ↺
    </button>
  </figcaption>

  <div class="page" aria-hidden="true">
    {#each lines as line, lineIndex (lineIndex)}
      <p class="line {line.kind}" class:shaped={lineStarted(lineIndex)}>
        {#if line.kind === 'task' || line.kind === 'done'}
          <span class="box" class:ticked={line.kind === 'done'}></span>
        {/if}
        {#each line.runs as run, runIndex (runIndex)}
          {@const text = shown(starts[lineIndex]?.[runIndex] ?? 0, run)}
          {#if text}
            <span
              class={[
                run.mark && 'mark',
                closed(lineIndex, run) && run.style,
              ]}>{text}</span
            >
          {/if}
        {/each}
        {#if typed > (starts[lineIndex]?.[0] ?? 0) && (lineIndex === lines.length - 1 || typed <= (starts[lineIndex + 1]?.[0] ?? 0))}
          <i class="caret"></i>
        {/if}
      </p>
    {/each}
  </div>
</figure>

<style>
  .sheet {
    position: relative;
    margin: 0;
    border: 1px solid var(--hairline);
    border-radius: 14px;
    background: var(--sheet);
    box-shadow:
      0 1px 0 color-mix(in srgb, white 4%, transparent) inset,
      0 30px 60px -30px color-mix(in srgb, black 35%, transparent),
      0 12px 24px -16px color-mix(in srgb, black 25%, transparent);
    overflow: hidden;
  }

  .crumb {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    padding: 0.85rem 1.2rem;
    border-bottom: 1px solid var(--hairline);
    font-family: var(--font-ui);
    font-size: 0.78rem;
    color: var(--ink-faint);
  }

  .dot {
    width: 0.55rem;
    height: 0.55rem;
    border-radius: 50%;
    background: var(--life-muted);
  }

  .sep {
    color: var(--guide);
  }

  .here {
    color: var(--ink-soft);
  }

  .again {
    margin-left: auto;
    font-size: 0.95rem;
    color: var(--ink-faint);
    transition: rotate var(--scene) var(--settle);
  }

  .again:hover {
    rotate: -180deg;
    color: var(--halo);
  }

  .page {
    min-height: 21rem;
    padding: clamp(1.6rem, 4vw, 2.8rem) clamp(1.6rem, 5vw, 3.4rem);
    font-size: clamp(1.05rem, 0.95rem + 0.4vw, 1.28rem);
    line-height: 1.65;
    color: var(--ink);
  }

  .line {
    min-height: 1.65em;
    transition:
      font-size var(--panel) var(--settle),
      color var(--panel);
  }

  .line + .line {
    margin-top: 0.7rem;
  }

  .h1.shaped {
    margin-bottom: 1.1rem;
    font-size: 1.9em;
    font-weight: 500;
    line-height: 1.15;
    letter-spacing: -0.02em;
    color: var(--ink-strong);
  }

  .mark {
    display: inline-block;
    max-width: 4em;
    color: var(--ink-faint);
    opacity: 0.65;
    white-space: pre;
    vertical-align: bottom;
    overflow: hidden;
    transition:
      max-width var(--scene) var(--glide),
      opacity var(--panel) var(--glide);
  }

  .h1 .mark {
    font-weight: 400;
  }

  .hidden .mark {
    max-width: 0;
    opacity: 0;
  }

  .em {
    font-style: italic;
  }

  .strong {
    font-weight: 600;
    color: var(--ink-strong);
  }

  .box {
    display: inline-block;
    width: 0;
    height: 0.85em;
    margin-right: 0;
    border: 0 solid var(--track);
    border-radius: 3px;
    vertical-align: -0.08em;
    opacity: 0;
    transition:
      width var(--scene) var(--glide),
      margin var(--scene) var(--glide),
      opacity var(--panel);
  }

  .hidden .shaped .box {
    width: 0.85em;
    margin-right: 0.55em;
    border-width: 1.2px;
    opacity: 1;
  }

  .hidden .shaped .box.ticked {
    background: var(--halo);
    border-color: var(--halo);
  }

  .done.shaped {
    color: var(--ink-faint);
  }

  .done.shaped .mark ~ span:not(.mark) {
    text-decoration: line-through;
    text-decoration-color: var(--guide);
  }

  .caret {
    display: inline-block;
    width: 1.5px;
    height: 1.05em;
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
</style>

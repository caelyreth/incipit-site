<!--
  Code, set as a specimen: its language in the margin, a quiet copy.
-->
<script lang="ts">
  import type { Snippet } from 'svelte'

  let {
    language,
    filename,
    children,
    class: className = '',
    ...rest
  }: {
    language?: string
    filename?: string
    class?: string
    children?: Snippet
  } & Record<string, unknown> = $props()

  let pre = $state<HTMLPreElement>()
  let copied = $state(false)

  async function copy() {
    const text = pre?.querySelector('code')?.textContent ?? ''
    await navigator.clipboard.writeText(text)
    copied = true
    setTimeout(() => (copied = false), 1800)
  }

  const shown = $derived(
    filename ?? (language && language !== 'plain' ? language : ''),
  )
</script>

<figure class="specimen">
  <figcaption>
    <span class="label">{shown}</span>
    <button type="button" class="label copy" onclick={copy}>
      {copied ? '✓' : 'copy'}
    </button>
  </figcaption>
  <pre
    bind:this={pre}
    class={className}
    {...rest}>{@render children?.()}</pre>
</figure>

<style>
  .specimen {
    position: relative;
    margin: 1.6em 0;
    padding: 0.9rem 1.1rem 1rem;
    background: color-mix(in srgb, var(--inset) 70%, transparent);
    border-left: 2px solid var(--halo-muted);
  }

  figcaption {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.5rem;
  }

  .copy {
    opacity: 0.6;
    transition: opacity var(--normal) var(--glide);
  }

  .specimen:hover .copy,
  .copy:focus-visible {
    opacity: 1;
  }

  pre {
    margin: 0;
    overflow-x: auto;
    font-size: 0.84em;
    line-height: 1.65;
    background: none !important;
  }

  pre :global(code) {
    font-size: 1em;
    background: none;
    padding: 0;
  }
</style>

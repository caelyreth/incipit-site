<!--
  A code block: its language above it, and a copy button.
-->
<script lang="ts">
  import { Check, Copy, FileCode } from '@lucide/svelte'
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

<figure class="code">
  <figcaption>
    <span class="label">
      {#if shown}
        <FileCode size={13} strokeWidth={1.75} aria-hidden="true" />
      {/if}
      {shown}
    </span>
    <button type="button" class="copy" onclick={copy}>
      {#if copied}
        <Check size={12} strokeWidth={2} aria-hidden="true" />
      {:else}
        <Copy size={12} strokeWidth={1.75} aria-hidden="true" />
      {/if}
      {copied ? 'Copied' : 'Copy'}
    </button>
  </figcaption>
  <pre
    bind:this={pre}
    class={className}
    {...rest}>{@render children?.()}</pre>
</figure>

<style>
  .code {
    overflow: hidden;
    border: 1px solid var(--hairline);
    border-radius: 8px;
    background: var(--inset);
  }

  figcaption {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 2rem;
    padding: 0 0.4rem 0 0.9rem;
    border-bottom: 1px solid var(--hairline);
  }

  figcaption .label {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    color: var(--ink);
  }

  .copy {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.15rem 0.5rem;
    border-radius: 4px;
    font-size: var(--text-xs);
    color: var(--ink);
    transition:
      background-color var(--quick),
      color var(--quick);
  }

  .copy:hover {
    background: var(--hover);
    color: var(--ink-strong);
  }

  pre {
    margin: 0;
    padding: 0.8rem 0.9rem;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    font-size: var(--text-sm);
    line-height: 1.6;
    background: none !important;
  }

  pre :global(code) {
    font-size: 1em;
    background: none;
    padding: 0;
  }
</style>

<!--
  A quotation, or, marked as one of GitHub's alerts, a note set apart.
-->
<script lang="ts">
  import type { Snippet } from 'svelte'

  let {
    as,
    children,
    ...rest
  }: { as?: string; children?: Snippet } & Record<string, unknown> =
    $props()
</script>

{#if as}
  <aside class="note {as}" {...rest}>
    <span class="label">{as}</span>
    <div>{@render children?.()}</div>
  </aside>
{:else}
  <blockquote {...rest}>{@render children?.()}</blockquote>
{/if}

<style>
  blockquote {
    padding-left: 1em;
    border-left: 2px solid var(--guide);
    color: var(--ink-soft);
  }

  .note {
    display: grid;
    gap: 0.35rem;
    padding: 0.85rem 1rem;
    border: 1px solid var(--halo-muted);
    border-radius: 8px;
    background: var(--halo-surface);
    font-size: var(--text-sm);
  }

  .note .label {
    color: var(--halo);
  }

  .note.tip {
    border-color: var(--life-muted);
    background: var(--life-surface);
  }

  .note.tip .label {
    color: var(--life);
  }

  .note.warning,
  .note.caution {
    border-color: var(--afterglow-muted);
    background: var(--afterglow-surface);
  }

  .note.warning .label,
  .note.caution .label {
    color: var(--afterglow);
  }

  .note :global(p + p) {
    margin-top: 0.6em;
  }
</style>

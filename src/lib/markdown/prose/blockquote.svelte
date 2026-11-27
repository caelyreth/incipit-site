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
    position: relative;
    margin: 1.6em 0;
    padding-left: 1.4em;
    font-style: italic;
    color: var(--ink-strong);
  }

  blockquote::before {
    content: '“';
    position: absolute;
    left: -0.1em;
    top: -0.15em;
    font-size: 2.6em;
    line-height: 1;
    color: var(--halo);
  }

  .note {
    display: grid;
    grid-template-columns: 6.5rem 1fr;
    gap: 1rem;
    margin: 1.8em 0;
    padding: 1rem 0;
    border-block: 1px solid var(--hairline);
    font-size: 0.94em;
  }

  .note .label {
    padding-top: 0.35em;
    color: var(--halo);
  }

  .note.warning .label,
  .note.caution .label {
    color: var(--afterglow);
  }

  .note.tip .label {
    color: var(--life);
  }

  .note :global(p + p) {
    margin-top: 0.7em;
  }

  @media (max-width: 36rem) {
    .note {
      grid-template-columns: 1fr;
      gap: 0.3rem;
    }
  }
</style>

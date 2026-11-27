<!--
  Steps (`::steps` around an ordered list): numbered, joined by a line.
-->
<script lang="ts">
  import type { Snippet } from 'svelte'

  let { children }: { children?: Snippet } = $props()
</script>

<div class="steps">
  {@render children?.()}
</div>

<style>
  .steps :global(ol) {
    counter-reset: step;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .steps :global(ol > li) {
    position: relative;
    counter-increment: step;
    padding: 0 0 1.4em 2.6rem;
  }

  .steps :global(ol > li + li) {
    margin-top: 0;
  }

  .steps :global(ol > li::before) {
    content: counter(step);
    position: absolute;
    top: 0;
    left: 0;
    display: grid;
    place-items: center;
    width: 1.7rem;
    height: 1.7rem;
    border: 1px solid var(--hairline);
    border-radius: 50%;
    background: var(--raised);
    font-size: var(--text-xs);
    font-weight: 600;
    color: var(--ink-strong);
  }

  .steps :global(ol > li:not(:last-child)::after) {
    content: '';
    position: absolute;
    top: 1.9rem;
    bottom: 0.2rem;
    left: 0.85rem;
    width: 1px;
    background: var(--hairline);
  }
</style>

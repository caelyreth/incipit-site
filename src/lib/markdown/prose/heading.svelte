<script lang="ts">
  import type { Snippet } from 'svelte'

  let {
    level,
    id,
    children,
    ...rest
  }: {
    level: 2 | 3 | 4
    id?: string
    children?: Snippet
  } & Record<string, unknown> = $props()
</script>

<svelte:element this={`h${level}`} {id} {...rest}>
  {@render children?.()}
  {#if id}
    <a class="mark" href={`#${id}`} aria-hidden="true" tabindex="-1">¶</a>
  {/if}
</svelte:element>

<style>
  .mark {
    margin-left: 0.3em;
    font-size: 0.6em;
    font-style: normal;
    color: var(--halo);
    text-decoration: none;
    opacity: 0;
    transition: opacity var(--normal) var(--glide);
  }

  :global(:is(h2, h3, h4):hover) > .mark {
    opacity: 1;
  }
</style>

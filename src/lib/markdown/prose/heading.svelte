<script lang="ts">
  import { Hash } from '@lucide/svelte'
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
    <a class="mark" href={`#${id}`} aria-hidden="true" tabindex="-1">
      <Hash size={14} strokeWidth={2} />
    </a>
  {/if}
</svelte:element>

<style>
  .mark {
    display: inline-flex;
    align-items: center;
    margin-left: 0.35em;
    color: var(--ink-faint);
    text-decoration: none;
    vertical-align: middle;
    opacity: 0;
    transition: opacity var(--quick);
  }

  :global(:is(h2, h3, h4):hover) > .mark {
    opacity: 1;
  }
</style>

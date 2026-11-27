<!--
  A note in the margin (`::aside`), set beside the line it belongs to where
  there is room, and in the text where there is not.
-->
<script lang="ts">
  import type { Snippet } from 'svelte'

  let { children }: { children?: Snippet } = $props()
</script>

<aside class="margin-note">
  <span class="star" aria-hidden="true">✳</span>
  {@render children?.()}
</aside>

<style>
  .margin-note {
    position: relative;
    margin: 1.2em 0;
    padding-left: 1.4em;
    font-size: var(--step--1);
    font-style: italic;
    line-height: 1.55;
    color: var(--ink-soft);
  }

  .star {
    position: absolute;
    left: 0;
    color: var(--halo);
    font-style: normal;
  }

  @media (min-width: 72rem) {
    .margin-note {
      float: right;
      clear: right;
      width: 12.5rem;
      margin: 0.3em -15rem 1em 0;
      padding-left: 0;
    }

    .star {
      position: static;
      margin-right: 0.35em;
    }
  }
</style>

<!--
  A side note (`::aside`), set apart from the text around it.
-->
<script lang="ts">
  import type { Snippet } from 'svelte'

  let { children }: { children?: Snippet } = $props()
</script>

<aside class="margin-note">
  {@render children?.()}
</aside>

<style>
  .margin-note {
    padding: 0.75rem 1rem;
    border-left: 2px solid var(--halo-muted);
    background: var(--inset);
    font-size: var(--text-sm);
    color: var(--ink-soft);
  }
</style>

<!--
  A torn sheet edge, as ../site draws it: a row of teeth in the sheet's own
  surface and grain, outlined in the rule. `bottom` hangs under a sheet;
  `top` rises above one. The surface is `--edge-surface`.
-->
<script lang="ts">
  import bottomMask from '#lib/assets/paper-edge-bottom-mask.svg'
  import topMask from '#lib/assets/paper-edge-top-mask.svg'

  let { side }: { side: 'top' | 'bottom' } = $props()

  const id = $props.id()
  const mask = $derived(side === 'top' ? topMask : bottomMask)
</script>

<div class="edge" aria-hidden="true" style:--edge-mask={`url("${mask}")`}>
  <svg focusable="false">
    <defs>
      <pattern
        id={`${id}-fill`}
        width="24"
        height="12"
        patternUnits="userSpaceOnUse"
      >
        {#if side === 'top'}
          <path class="fill" d="M0 0 12 12 24 0v12H0z" />
        {:else}
          <path class="fill" d="M0 0h24L12 12z" />
        {/if}
      </pattern>
      <pattern
        id={`${id}-line`}
        width="24"
        height="12"
        patternUnits="userSpaceOnUse"
      >
        <path class="line" d="M0 0 12 12 24 0" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id}-fill)`} />
  </svg>
  <svg class="outline" focusable="false">
    <rect width="100%" height="100%" fill={`url(#${id}-line)`} />
  </svg>
</div>

<style>
  .edge {
    position: relative;
    display: block;
    width: 100%;
    height: var(--edge-depth);
    flex: none;
    pointer-events: none;
  }

  svg {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
  }

  .edge::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    opacity: var(--grain-sheet);
    background-image: var(--grain);
    background-size: var(--grain-size);
    mask: var(--edge-mask) left top / 24px var(--edge-depth) repeat-x;
  }

  .outline {
    z-index: 2;
  }

  .fill {
    fill: var(--edge-surface, var(--sheet));
  }

  .line {
    fill: none;
    stroke: var(--edge-rule, var(--hairline));
    stroke-linecap: square;
    stroke-linejoin: bevel;
    stroke-width: 1.5;
  }
</style>

<!--
  Incipit's name as the app sets it wherever it names itself
  (components.Wordmark): the UI face, bold and drawn a little tight, in the
  text's ink, its full stop in the accent's, the two on one baseline.
-->
<script lang="ts">
  let { size = '1rem' }: { size?: string } = $props()
</script>

<span class="wordmark" style:font-size={size}
  >Incipit<span class="stop">.</span></span
>

<style>
  .wordmark {
    font-family: var(--font-ui);
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1;
    color: var(--ink-strong);
    white-space: nowrap;
    font-variant-numeric: lining-nums;
  }

  .stop {
    color: var(--halo);
    letter-spacing: 0;
  }
</style>

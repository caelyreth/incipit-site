<!--
  The ribbon a bound book keeps its place with: silk, in the accent, its
  tail cut in a swallow's fork. It hangs a little further down the page the
  further one has read, and only where there is far to read.
-->
<script lang="ts">
  import { afterNavigate } from '$app/navigation'

  let progress = $state(0)
  let long = $state(false)

  function measure() {
    const room = document.documentElement.scrollHeight - innerHeight
    long = room > innerHeight * 1.2
    progress = room > 0 ? Math.min(1, Math.max(0, scrollY / room)) : 0
  }

  afterNavigate(() => {
    requestAnimationFrame(measure)
  })
</script>

<svelte:window onscroll={measure} onresize={measure} />

<div class="ribbon" class:long style:--read={progress} aria-hidden="true">
  <span class="silk"></span>
</div>

<style>
  .ribbon {
    position: fixed;
    top: 0;
    right: max(0.4rem, calc(var(--gutter) * 0.36 - 5px));
    z-index: 41;
    width: 11px;
    pointer-events: none;
    translate: 0 -100%;
    transition: translate 700ms var(--settle);
  }

  .ribbon.long {
    translate: 0 0;
  }

  .silk {
    display: block;
    width: 100%;
    height: calc(2.6rem + var(--read) * 34vh);
    background:
      linear-gradient(
        90deg,
        color-mix(in srgb, var(--halo-strong) 88%, black) 0 18%,
        var(--halo-strong) 34%,
        color-mix(in srgb, var(--halo-strong) 70%, white) 52%,
        var(--halo-strong) 70%,
        color-mix(in srgb, var(--halo-strong) 82%, black) 100%
      ),
      var(--halo-strong);
    clip-path: polygon(
      0 0,
      100% 0,
      100% 100%,
      50% calc(100% - 7px),
      0 100%
    );
    box-shadow: 0 0 0 0.5px color-mix(in srgb, black 12%, transparent);
    transition: height 160ms linear;
  }

  @media (max-width: 48rem) {
    .ribbon {
      display: none;
    }
  }
</style>

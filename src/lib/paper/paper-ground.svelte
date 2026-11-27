<script lang="ts">
  import type { Attachment } from 'svelte/attachments'

  import { currentDrift, onDrift } from './drift.ts'
  import { Paper, readInk, type PaperInk } from './engine.ts'

  const scaleCap = 2

  const ground: Attachment<HTMLCanvasElement> = (canvas) => {
    let paper: Paper
    try {
      paper = new Paper(canvas)
    } catch {
      canvas.hidden = true
      return
    }
    const root = document.documentElement
    let ink: PaperInk = readInk(root)
    let pending = 0

    const draw = () => {
      pending = 0
      paper.draw({
        width: innerWidth,
        height: innerHeight,
        scale: Math.min(devicePixelRatio, scaleCap),
        scroll: scrollY,
        drift: currentDrift(),
        ink,
      })
      canvas.dataset.ready = ''
    }
    const request = () => {
      pending ||= requestAnimationFrame(draw)
    }
    const retheme = () => {
      ink = readInk(root)
      request()
    }

    const scheme = matchMedia('(prefers-color-scheme: dark)')
    const themes = new MutationObserver(retheme)
    themes.observe(root, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    scheme.addEventListener('change', retheme)
    addEventListener('scroll', request, { passive: true })
    addEventListener('resize', request)
    const stopDrift = onDrift(request)
    draw()

    return () => {
      cancelAnimationFrame(pending)
      themes.disconnect()
      scheme.removeEventListener('change', retheme)
      removeEventListener('scroll', request)
      removeEventListener('resize', request)
      stopDrift()
      paper.dispose()
    }
  }
</script>

<canvas class="paper" aria-hidden="true" {@attach ground}></canvas>

<style>
  .paper {
    position: fixed;
    inset: 0;
    z-index: -1;
    width: 100vw;
    height: 100vh;
    max-width: none;
    pointer-events: none;
    opacity: 0;
    transition: opacity 900ms var(--glide);
  }

  .paper:global([data-ready]) {
    opacity: 1;
  }
</style>

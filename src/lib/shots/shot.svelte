<!--
  A screenshot of the app, by name. The pictures live in
  `references/Incipit Screenshots/` as `<File>_Light.webp` (Daybreak) and
  `<File>_Dark.webp` (Starfield); `files` below says which file each name
  shows. That folder is kept out of Git, so a checkout without it shows the
  placeholder in each slot. The build turns each picture into AVIF and WebP
  at 1x and 2x (`?enhanced`), with its size fixed so nothing shifts.

  Only the current theme's picture is fetched first, decided without
  script:
  - one <picture> follows the system's light or dark;
  - a reader who chose a theme against their system gets a second, lazy
    <picture> in that theme, shown in place of the first.
  Once the page is idle, the other theme's pictures are fetched at low
  priority, so switching theme shows them at once; not on Save-Data or a
  slow connection.

  `priority` is for the one shot in the first screen: fetched at once, at
  high priority, as it may be the largest thing painted.
-->
<script module lang="ts">
  import type { Picture } from 'vite-imagetools'

  const pictures = import.meta.glob<Picture>(
    '/references/Incipit Screenshots/*_{Light,Dark}.webp',
    { eager: true, query: '?enhanced', import: 'default' },
  )

  /**
   * Which reference file each shot shows.
   */
  const files: Record<string, string> = {
    page: 'Page',
    marks: 'Desk',
    field: 'Field',
    desk: 'Sheet',
    settings: 'Settings',
  }

  function find(name: string, theme: 'Light' | 'Dark'): Picture | null {
    const file = files[name]
    return file
      ? (pictures[
          `/references/Incipit Screenshots/${file}_${theme}.webp`
        ] ?? null)
      : null
  }

  const mime: Record<string, string> = {
    avif: 'image/avif',
    webp: 'image/webp',
    png: 'image/png',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
  }

  const darkScheme = '(prefers-color-scheme: dark)'

  let prefetching = false

  function slowConnection() {
    const { connection } = navigator as {
      connection?: { saveData?: boolean; effectiveType?: string }
    }
    return (
      connection?.saveData === true ||
      /(^|-)2g$/.test(connection?.effectiveType ?? '')
    )
  }

  function showsDark() {
    const { theme } = document.documentElement.dataset
    return (
      theme === 'starfield' ||
      (theme !== 'daybreak' && matchMedia(darkScheme).matches)
    )
  }

  /* A detached copy of each hidden picture, eager and low priority: the
     browser picks the format and density it would show, and caches it. */
  function fetchOtherTheme() {
    if (slowConnection()) {
      return
    }
    const other = showsDark() ? '.chosen-light' : '.chosen-dark'
    for (const picture of document.querySelectorAll(`.shot ${other}`)) {
      const copy = picture.cloneNode(true) as HTMLPictureElement
      const img = copy.querySelector('img')
      if (img) {
        img.fetchPriority = 'low'
        img.loading = 'eager'
      }
    }
  }

  function prefetchOtherTheme() {
    if (prefetching) {
      return
    }
    prefetching = true
    const idle = () =>
      'requestIdleCallback' in window
        ? requestIdleCallback(fetchOtherTheme, { timeout: 4000 })
        : setTimeout(fetchOtherTheme, 1500)
    if (document.readyState === 'complete') {
      idle()
    } else {
      addEventListener('load', idle, { once: true })
    }
  }
</script>

<script lang="ts">
  let {
    name,
    alt,
    missing,
    ratio = '16 / 10',
    caption = false,
    priority = false,
  }: {
    name: string
    alt: string
    missing: string
    ratio?: string
    caption?: boolean
    priority?: boolean
  } = $props()

  const light = $derived(find(name, 'Light'))
  const dark = $derived(find(name, 'Dark'))
  const fallback = $derived(light ?? dark)

  $effect(() => {
    if (light && dark) {
      prefetchOtherTheme()
    }
  })
</script>

{#snippet sources(picture: Picture, media?: string)}
  {#each Object.entries(picture.sources) as [format, srcset] (format)}
    <source {srcset} {media} type={mime[format]} />
  {/each}
{/snippet}

{#snippet image(picture: Picture, eager: boolean)}
  <img
    src={picture.img.src}
    width={picture.img.w}
    height={picture.img.h}
    {alt}
    loading={eager ? 'eager' : 'lazy'}
    fetchpriority={eager ? 'high' : undefined}
    decoding="async"
  />
{/snippet}

<figure class="shot">
  <div class="frame" style:aspect-ratio={ratio}>
    {#if light && dark}
      <picture class="system">
        {@render sources(dark, darkScheme)}
        {@render sources(light)}
        {@render image(light, priority)}
      </picture>
      <picture class="chosen-light">
        {@render sources(light)}
        {@render image(light, false)}
      </picture>
      <picture class="chosen-dark">
        {@render sources(dark)}
        {@render image(dark, false)}
      </picture>
    {:else if fallback}
      <picture>
        {@render sources(fallback)}
        {@render image(fallback, priority)}
      </picture>
    {:else}
      <div class="empty" role="img" aria-label={alt}>
        <span class="label">{missing}</span>
        <code>{files[name] ?? name}_Light.webp</code>
      </div>
    {/if}
  </div>
  {#if caption}
    <figcaption>{alt}</figcaption>
  {/if}
</figure>

<style>
  .shot {
    display: grid;
    gap: 0.75rem;
  }

  .frame {
    position: relative;
    overflow: hidden;
    border: 1px solid var(--hairline);
    border-radius: var(--radius);
    background: var(--inset);
  }

  picture {
    display: block;
    height: 100%;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top left;
  }

  /* The chosen-theme pictures stay out of layout, so they are never
     fetched, unless the chosen theme goes against the system's. */
  .chosen-light,
  .chosen-dark {
    display: none;
  }

  @media (prefers-color-scheme: dark) {
    :global([data-theme='daybreak']) .system {
      display: none;
    }

    :global([data-theme='daybreak']) .chosen-light {
      display: block;
    }
  }

  @media (prefers-color-scheme: light) {
    :global([data-theme='starfield']) .system {
      display: none;
    }

    :global([data-theme='starfield']) .chosen-dark {
      display: block;
    }
  }

  .empty {
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 0.4rem;
    height: 100%;
    background-image: repeating-linear-gradient(
      -55deg,
      transparent 0 7px,
      var(--subtle) 7px 8px
    );
  }

  .empty .label,
  .empty code {
    color: var(--ink);
  }

  .empty code {
    font-size: var(--text-xs);
  }

  figcaption {
    font-size: var(--text-sm);
    color: var(--ink-soft);
  }
</style>

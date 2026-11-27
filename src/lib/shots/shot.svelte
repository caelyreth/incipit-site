<!--
  A screenshot of the app, by name. Put `<name>.png` (Daybreak) in this
  folder, and `<name>-dark.png` (Starfield) beside it if there is one. The
  build turns each into AVIF and WebP at 1x and 2x (`?enhanced`), with its
  size fixed so nothing shifts as it loads. Until a file is there, the slot
  keeps its place and says what goes in it.

  Which theme to show is decided without script, so the right file is the
  only one fetched:
  - one <picture> follows the system's light or dark, which is what most
    readers see;
  - a reader who chose a theme against their system gets a second, lazy
    <picture> in that theme, shown in place of the first.

  `priority` is for the one shot in the first screen: fetched at once, at
  high priority, as it may be the largest thing painted.
-->
<script module lang="ts">
  import type { Picture } from 'vite-imagetools'

  const files = import.meta.glob<Picture>('./*.{png,jpg,jpeg,webp,avif}', {
    eager: true,
    query: '?enhanced',
    import: 'default',
  })

  function find(name: string): Picture | null {
    for (const [path, picture] of Object.entries(files)) {
      if (path.replace(/^\.\//, '').replace(/\.[a-z]+$/, '') === name) {
        return picture
      }
    }
    return null
  }

  const mime: Record<string, string> = {
    avif: 'image/avif',
    webp: 'image/webp',
    png: 'image/png',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
  }

  const darkScheme = '(prefers-color-scheme: dark)'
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

  const light = $derived(find(name))
  const dark = $derived(find(`${name}-dark`))
  const fallback = $derived(light ?? dark)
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
        <code>{name}.png</code>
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

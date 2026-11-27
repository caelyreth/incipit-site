<!--
  A screenshot of the app, by name. Put `<name>.png` (Daybreak) in this
  folder, and `<name>-dark.png` (Starfield) beside it if there is one: the
  page shows the one that matches its theme. Until a file is there, the
  slot keeps its place and says what goes in it.
-->
<script module lang="ts">
  const files = import.meta.glob<string>('./*.{png,jpg,jpeg,webp,avif}', {
    eager: true,
    query: '?url',
    import: 'default',
  })

  function find(name: string) {
    for (const [path, url] of Object.entries(files)) {
      if (path.replace(/^\.\//, '').replace(/\.[a-z]+$/, '') === name) {
        return url
      }
    }
    return null
  }
</script>

<script lang="ts">
  let {
    name,
    alt,
    missing,
    ratio = '16 / 10',
    caption = false,
  }: {
    name: string
    alt: string
    missing: string
    ratio?: string
    caption?: boolean
  } = $props()

  const light = $derived(find(name))
  const dark = $derived(find(`${name}-dark`))
</script>

<figure class="shot">
  <div class="frame" style:aspect-ratio={ratio}>
    {#if light}
      <img
        class={{ light: dark }}
        src={light}
        {alt}
        loading="lazy"
        decoding="async"
      />
      {#if dark}
        <img
          class="dark"
          src={dark}
          {alt}
          loading="lazy"
          decoding="async"
        />
      {/if}
    {:else if dark}
      <img src={dark} {alt} loading="lazy" decoding="async" />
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

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top left;
  }

  .dark {
    display: none;
  }

  :global([data-theme='starfield']) .light {
    display: none;
  }

  :global([data-theme='starfield']) .dark {
    display: block;
  }

  @media (prefers-color-scheme: dark) {
    :global([data-theme='system']) .light {
      display: none;
    }

    :global([data-theme='system']) .dark {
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

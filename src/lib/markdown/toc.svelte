<!--
  What a chapter holds, kept in the margin, its current heading marked as
  the reader passes it.
-->
<script lang="ts">
  import type { Attachment } from 'svelte/attachments'

  import type { TocLink } from '#lib/content/parse.server.ts'

  let { label, links }: { label: string; links: readonly TocLink[] } =
    $props()

  let active = $state('')

  const watch: Attachment = () => {
    const headings = links
      .map((link) => document.getElementById(link.id))
      .filter((node) => node !== null)
    const observer = new IntersectionObserver(
      (records) => {
        for (const record of records) {
          if (record.isIntersecting) active = record.target.id
        }
      },
      { rootMargin: '-15% 0px -70% 0px' },
    )
    for (const heading of headings) observer.observe(heading)
    return () => {
      observer.disconnect()
    }
  }
</script>

{#if links.length > 0}
  <nav class="toc" aria-label={label} {@attach watch}>
    <p class="label">{label}</p>
    <ol>
      {#each links as link (link.id)}
        <li>
          <a href={`#${link.id}`} class={{ active: active === link.id }}>
            {link.text}
          </a>
        </li>
      {/each}
    </ol>
  </nav>
{/if}

<style>
  .label {
    margin-bottom: 0.6rem;
  }

  ol {
    margin: 0;
    padding: 0;
    list-style: none;
    border-left: 1px solid var(--hairline);
  }

  a {
    position: relative;
    display: block;
    padding: 0.28rem 0.6rem 0.28rem 1rem;
    border-radius: 0 6px 6px 0;
    font-size: var(--text-sm);
    line-height: 1.35;
    color: var(--ink-soft);
    text-decoration: none;
    transition:
      color var(--quick),
      background-color var(--quick);
  }

  a::before {
    content: '';
    position: absolute;
    left: -1px;
    top: 0.3rem;
    bottom: 0.3rem;
    width: 2px;
    background: var(--ink-strong);
    transform: scaleY(0);
    transition:
      transform var(--normal) var(--ease),
      background-color var(--quick);
  }

  a:hover {
    background: var(--hover);
    color: var(--ink-strong);
  }

  a:hover::before {
    transform: scaleY(1);
    background: var(--guide);
  }

  a.active {
    background: var(--active);
    color: var(--ink-strong);
    font-weight: 600;
  }

  a.active::before {
    transform: scaleY(1);
    background: var(--ink-strong);
  }
</style>

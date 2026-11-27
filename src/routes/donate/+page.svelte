<script lang="ts">
  import {
    ArrowUpRight,
    Clock,
    Coffee,
    Heart,
    Mail,
    Users,
  } from '@lucide/svelte'

  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { ways } from '#lib/donate/ways.ts'
  import { wayNote } from '#lib/i18n/labels.ts'
  import Document from '#lib/markdown/document.svelte'
  import { m } from '#lib/paraglide/messages.js'
  import { scrollStagger } from '#lib/ui/motion.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const locale = $derived(data.locale)

  const wayIcons: Record<string, typeof Heart> = {
    'GitHub Sponsors': Heart,
    'Ko-fi': Coffee,
    'Open Collective': Users,
    'incipit@elm.fm': Mail,
  }
  const breadcrumbs = $derived([
    { name: m.sections_home(undefined, { locale }), path: '/' },
    { name: m.sections_donate(undefined, { locale }), path: '/donate' },
  ])
</script>

<PageMeta
  {locale}
  title={m.donate_title(undefined, { locale })}
  description={m.donate_lede(undefined, { locale })}
  {breadcrumbs}
/>

<header class="page-head rise">
  <h1>
    <Heart size={26} strokeWidth={1.75} aria-hidden="true" />
    {m.donate_title(undefined, { locale })}
  </h1>
  <p>{m.donate_lede(undefined, { locale })}</p>
</header>

<section class="band donate">
  <Document document={data.essay} />

  <div
    class="ways"
    {@attach scrollStagger('li', { y: 12, stagger: 0.05, duration: 0.45 })}
  >
    <h2 class="label">{m.donate_ways(undefined, { locale })}</h2>
    <ul>
      {#each ways as way (way.name)}
        {@const Icon = wayIcons[way.name] ?? Heart}
        <li>
          {#if way.href}
            <a class="way" href={way.href} rel="noreferrer">
              <span class="name">
                <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                {way.name}
              </span>
              <span class="note">{wayNote(way.name, locale)}</span>
              <span class="arrow" aria-hidden="true">
                <ArrowUpRight size={15} strokeWidth={1.75} />
              </span>
            </a>
          {:else}
            <span class="way closed">
              <span class="name">
                <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                {way.name}
              </span>
              <span class="note">{wayNote(way.name, locale)}</span>
              <span class="soon">
                <Clock size={12} strokeWidth={1.75} aria-hidden="true" />
                {m.donate_soon(undefined, { locale })}
              </span>
            </span>
          {/if}
        </li>
      {/each}
    </ul>
  </div>
</section>

<style>
  .donate {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: clamp(2rem, 5vw, 4rem);
    align-items: start;
  }

  .ways .label {
    margin-bottom: 0.75rem;
  }

  ul {
    display: grid;
    gap: 0.6rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .way {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0.15rem 1rem;
    align-items: center;
    padding: 1rem 1.2rem;
    border: 1px solid var(--hairline);
    border-radius: var(--radius);
    background: var(--raised);
    text-decoration: none;
    transition:
      background-color var(--quick),
      border-color var(--quick);
  }

  a.way:hover {
    border-color: var(--track);
    background: var(--hover);
  }

  .name {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-weight: 650;
    color: var(--ink-strong);
  }

  .note {
    grid-row: 2;
    font-size: var(--text-sm);
    color: var(--ink-soft);
  }

  .arrow,
  .soon {
    grid-row: 1 / span 2;
    grid-column: 2;
  }

  .arrow {
    color: var(--ink-faint);
  }

  .soon {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.2rem 0.55rem;
    border-radius: 999px;
    background: var(--inset);
    font-size: var(--text-xs);
    color: var(--ink);
  }

  .closed .name {
    color: var(--ink-soft);
  }

  @media (max-width: 52rem) {
    .donate {
      grid-template-columns: 1fr;
    }
  }
</style>

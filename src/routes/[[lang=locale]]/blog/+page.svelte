<script lang="ts">
  import Opener from '#lib/chrome/opener.svelte'
  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { longDate } from '#lib/content/dates.ts'
  import { localize } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import { reveal } from '#lib/motion/reveal.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))
</script>

<PageMeta
  locale={data.locale}
  title={t.sections.blog}
  description={t.blog.dek}
/>
<svelte:head>
  <link
    rel="alternate"
    type="application/rss+xml"
    title="Incipit"
    href={localize('/blog/feed.xml', data.locale)}
  />
</svelte:head>

<Opener
  folio="v"
  label={t.sections.blog}
  title={t.blog.title}
  dek={t.blog.dek}
>
  <a
    class="feed label"
    href={localize('/blog/feed.xml', data.locale)}
    data-sveltekit-reload
  >
    {t.blog.feed} ↗
  </a>
</Opener>

<section class="leaf">
  <ol class="posts wide" {@attach reveal({ selector: 'li', stagger: 0.1 })}>
    {#each data.posts as post (post.slug)}
      <li>
        <a href={localize(`/blog/${post.slug}`, data.locale)}>
          <time class="date" datetime={post.date}>
            {longDate(post.date, data.locale)}
          </time>
          <span class="body">
            <span class="title" lang={post.lang ?? undefined}
              >{post.title}</span
            >
            <span class="description" lang={post.lang ?? undefined}>
              {post.description}
            </span>
            {#if post.lang}
              <span class="lang label">{t.blog.in} English</span>
            {/if}
          </span>
        </a>
      </li>
    {/each}
  </ol>
</section>

<style>
  .feed {
    grid-column: wide;
    justify-self: start;
    margin-top: 1.6rem;
    text-decoration: none;
  }

  .posts {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li + li {
    border-top: 1px solid var(--hairline);
  }

  a {
    display: grid;
    grid-template-columns: 11rem 1fr;
    gap: 2rem;
    padding: 2.2rem 0;
    text-decoration: none;
  }

  .date {
    padding-top: 0.9rem;
    font-style: italic;
    color: var(--ink-faint);
  }

  .body {
    display: grid;
    gap: 0.7rem;
  }

  .title {
    font-size: var(--step-4);
    font-weight: 300;
    line-height: 1;
    letter-spacing: -0.03em;
    color: var(--ink-strong);
    font-variation-settings: 'opsz' 72;
    transition: font-style var(--normal);
  }

  .description {
    max-width: 34rem;
    font-size: var(--step-1);
    font-style: italic;
    color: var(--ink-soft);
  }

  .lang {
    color: var(--halo);
  }

  a:hover .title {
    font-style: italic;
  }

  @media (max-width: 44rem) {
    a {
      grid-template-columns: 1fr;
      gap: 0.4rem;
    }

    .date {
      padding-top: 0;
    }
  }
</style>

<script lang="ts">
  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { longDate } from '#lib/content/dates.ts'
  import { localize } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))
</script>

<PageMeta
  locale={data.locale}
  title={t.blog.title}
  description={t.blog.lede}
/>

<header class="page-head">
  <h1>{t.blog.title}</h1>
  <p>{t.blog.lede}</p>
  <p class="feed">
    <a href={localize('/blog/feed.xml', data.locale)}>{t.blog.feed}</a>
  </p>
</header>

<section class="band">
  <ol class="posts">
    {#each data.posts as post (post.slug)}
      <li>
        <a href={localize(`/blog/${post.slug}`, data.locale)}>
          <time datetime={post.date}
            >{longDate(post.date, data.locale)}</time
          >
          <span class="body" lang={post.lang ?? undefined}>
            <span class="title">{post.title}</span>
            <span class="description">{post.description}</span>
          </span>
        </a>
      </li>
    {/each}
  </ol>
</section>

<style>
  .feed {
    font-size: var(--text-sm) !important;
  }

  .posts {
    max-width: 48rem;
    margin: 0;
    padding: 0;
    list-style: none;
    border-top: 1px solid var(--hairline);
  }

  li {
    border-bottom: 1px solid var(--hairline);
  }

  a {
    display: grid;
    grid-template-columns: 10rem minmax(0, 1fr);
    gap: 1.5rem;
    padding: 1.1rem 0.6rem;
    margin-inline: -0.6rem;
    border-radius: 6px;
    text-decoration: none;
    transition: background-color var(--quick);
  }

  a:hover {
    background: var(--hover);
  }

  time {
    font-size: var(--text-sm);
    color: var(--ink-soft);
  }

  .body {
    display: grid;
    gap: 0.25rem;
  }

  .title {
    font-size: var(--text-lg);
    font-weight: 650;
    color: var(--ink-strong);
  }

  a:hover .title {
    text-decoration: underline;
    text-decoration-color: var(--ink-soft);
  }

  .description {
    color: var(--ink-soft);
  }

  @media (max-width: 40rem) {
    a {
      grid-template-columns: 1fr;
      gap: 0.3rem;
    }
  }
</style>

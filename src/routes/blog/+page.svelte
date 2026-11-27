<script lang="ts">
  import {
    ArrowRight,
    Calendar,
    Clock,
    Newspaper,
    Rss,
  } from '@lucide/svelte'

  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { longDate } from '#lib/content/dates.ts'
  import { m } from '#lib/paraglide/messages.js'
  import { localizeHref } from '#lib/paraglide/runtime.js'
  import { scrollStagger } from '#lib/ui/motion.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const locale = $derived(data.locale)
  const featured = $derived(data.posts[0])
  const rest = $derived(data.posts.slice(1))
  const breadcrumbs = $derived([
    { name: m.sections_home(undefined, { locale }), path: '/' },
    { name: m.sections_blog(undefined, { locale }), path: '/blog' },
  ])
</script>

<PageMeta
  {locale}
  title={m.blog_title(undefined, { locale })}
  description={m.blog_lede(undefined, { locale })}
  {breadcrumbs}
/>

<header class="page-head blog-head rise">
  <div class="head-copy">
    <h1>
      <Newspaper size={26} strokeWidth={1.75} aria-hidden="true" />
      {m.blog_title(undefined, { locale })}
    </h1>
    <p>{m.blog_lede(undefined, { locale })}</p>
  </div>
  <a
    class="button feed-btn"
    href={localizeHref('/blog/feed.xml', { locale })}
  >
    <Rss size={15} strokeWidth={1.75} aria-hidden="true" />
    {m.blog_feed(undefined, { locale })}
  </a>
</header>

<section
  class="band blog-band"
  {@attach scrollStagger('.featured, .post-card', {
    y: 14,
    stagger: 0.06,
    duration: 0.48,
  })}
>
  {#if featured}
    <a
      class="featured"
      href={localizeHref(`/blog/${featured.slug}`, { locale })}
    >
      <div class="featured-main">
        <div class="meta">
          <span class="badge">
            <Newspaper size={13} strokeWidth={1.75} aria-hidden="true" />
            {m.home_latest(undefined, { locale })}
          </span>
          <time datetime={featured.date}>
            <Calendar size={13} strokeWidth={1.75} aria-hidden="true" />
            {longDate(featured.date, locale)}
          </time>
          <span class="read-time">
            <Clock size={13} strokeWidth={1.75} aria-hidden="true" />
            {m.blog_read_time(
              { minutes: String(featured.readingMinutes) },
              { locale },
            )}
          </span>
        </div>

        <h2 lang={featured.lang ?? undefined}>{featured.title}</h2>
        <p class="description" lang={featured.lang ?? undefined}>
          {featured.description}
        </p>

        <span class="cta">
          {m.blog_read_more(undefined, { locale })}
          <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
        </span>
      </div>

      {#if featured.headings.length > 0}
        <div class="outline" lang={featured.lang ?? undefined}>
          <p class="label">{m.docs_on_this_page(undefined, { locale })}</p>
          <ol>
            {#each featured.headings as heading, index (heading)}
              <li>
                <span class="num">{String(index + 1).padStart(2, '0')}</span
                >
                <span>{heading}</span>
              </li>
            {/each}
          </ol>
        </div>
      {/if}
    </a>
  {/if}

  {#if rest.length > 0}
    <ol class="posts-grid">
      {#each rest as post (post.slug)}
        <li>
          <a
            class="post-card"
            href={localizeHref(`/blog/${post.slug}`, { locale })}
          >
            <div class="meta">
              <time datetime={post.date}>
                <Calendar size={13} strokeWidth={1.75} aria-hidden="true" />
                {longDate(post.date, locale)}
              </time>
              <span class="read-time">
                <Clock size={13} strokeWidth={1.75} aria-hidden="true" />
                {m.blog_read_time(
                  { minutes: String(post.readingMinutes) },
                  { locale },
                )}
              </span>
            </div>
            <h3 lang={post.lang ?? undefined}>{post.title}</h3>
            <p class="description" lang={post.lang ?? undefined}>
              {post.description}
            </p>
          </a>
        </li>
      {/each}
    </ol>
  {/if}
</section>

<style>
  .blog-head {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1rem 2rem;
  }

  .head-copy {
    display: grid;
    gap: 0.35rem;
  }

  .blog-band {
    display: grid;
    gap: 1.5rem;
  }

  .featured {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(15rem, 1fr);
    border: 1px solid var(--hairline);
    border-radius: var(--radius);
    background: var(--raised);
    text-decoration: none;
    overflow: hidden;
    transition:
      background-color var(--quick),
      border-color var(--quick);
  }

  .featured:hover {
    border-color: var(--track);
    background: var(--hover);
  }

  .featured-main {
    display: grid;
    align-content: space-between;
    gap: 1rem;
    padding: clamp(1.35rem, 2.5vw, 2rem);
  }

  .meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem 1rem;
    font-size: var(--text-xs);
    color: var(--ink-soft);
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.2rem 0.55rem;
    border: 1px solid var(--hairline);
    border-radius: 999px;
    background: var(--inset);
    font-weight: 600;
    color: var(--ink-strong);
  }

  time,
  .read-time {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
  }

  .featured h2 {
    font-size: var(--text-xl);
  }

  .description {
    color: var(--ink-soft);
  }

  .cta {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    margin-top: 0.25rem;
    font-size: var(--text-sm);
    font-weight: 600;
    color: var(--ink-strong);
  }

  .outline {
    display: grid;
    align-content: start;
    gap: 0.75rem;
    padding: clamp(1.35rem, 2.5vw, 2rem);
    border-left: 1px solid var(--hairline);
    background: color-mix(in oklab, var(--inset) 55%, transparent);
  }

  .outline ol {
    display: grid;
    gap: 0.55rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .outline li {
    display: flex;
    align-items: baseline;
    gap: 0.75rem;
    padding-top: 0.55rem;
    border-top: 1px solid var(--hairline);
    font-size: var(--text-sm);
    color: var(--ink);
  }

  .outline li:first-child {
    padding-top: 0;
    border-top: 0;
  }

  .num {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--ink-soft);
  }

  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr));
    gap: 1rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .post-card {
    display: grid;
    align-content: start;
    gap: 0.55rem;
    height: 100%;
    padding: 1.25rem;
    border: 1px solid var(--hairline);
    border-radius: var(--radius);
    background: var(--raised);
    text-decoration: none;
    transition:
      background-color var(--quick),
      border-color var(--quick);
  }

  .post-card:hover {
    border-color: var(--track);
    background: var(--hover);
  }

  .post-card h3 {
    font-size: var(--text-lg);
  }

  @media (max-width: 52rem) {
    .featured {
      grid-template-columns: 1fr;
    }

    .outline {
      border-left: 0;
      border-top: 1px solid var(--hairline);
    }
  }
</style>

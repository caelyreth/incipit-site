<script lang="ts">
  import {
    ArrowLeft,
    ArrowRight,
    Calendar,
    Clock,
    Newspaper,
  } from '@lucide/svelte'

  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { longDate } from '#lib/content/dates.ts'
  import Document from '#lib/markdown/document.svelte'
  import Toc from '#lib/markdown/toc.svelte'
  import { m } from '#lib/paraglide/messages.js'
  import { localizeHref } from '#lib/paraglide/runtime.js'
  import {
    blogPostingSchema,
    siteOrigin,
  } from '#lib/seo/structured-data.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const locale = $derived(data.locale)
  const links = $derived(data.post.document.meta.toc?.links ?? [])
  const postUrl = $derived(
    `${siteOrigin}${localizeHref(`/blog/${data.post.slug}`, { locale })}`,
  )
  const schemas = $derived([
    blogPostingSchema({
      title: data.post.title,
      description: data.post.description,
      date: data.date,
      url: postUrl,
      locale,
    }),
  ])
  const breadcrumbs = $derived([
    { name: m.sections_home(undefined, { locale }), path: '/' },
    { name: m.sections_blog(undefined, { locale }), path: '/blog' },
    { name: data.post.title, path: `/blog/${data.post.slug}` },
  ])
</script>

<PageMeta
  {locale}
  title={data.post.title}
  description={data.post.description}
  type="article"
  publishedTime={data.date}
  markdownPath={`/blog/${data.post.slug}.md`}
  {breadcrumbs}
  {schemas}
/>

<header class="page-head rise">
  <h1 lang={data.post.fallback ? 'en' : undefined}>
    <Newspaper size={26} strokeWidth={1.75} aria-hidden="true" />
    <span>{data.post.title}</span>
  </h1>
  {#if data.post.description}
    <p lang={data.post.fallback ? 'en' : undefined}>
      {data.post.description}
    </p>
  {/if}
</header>

<div class="post">
  <aside class="rail">
    <a class="back" href={localizeHref('/blog', { locale })}>
      <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
      {m.blog_back(undefined, { locale })}
    </a>

    <dl class="facts">
      <div>
        <dt>
          <Calendar size={13} strokeWidth={1.75} aria-hidden="true" />
          <span class="sr-only">{m.blog_title(undefined, { locale })}</span>
        </dt>
        <dd>
          <time datetime={data.date}>{longDate(data.date, locale)}</time>
        </dd>
      </div>
      <div>
        <dt>
          <Clock size={13} strokeWidth={1.75} aria-hidden="true" />
          <span class="sr-only">
            {m.blog_read_time(
              { minutes: String(data.readingMinutes) },
              { locale },
            )}
          </span>
        </dt>
        <dd>
          {m.blog_read_time(
            { minutes: String(data.readingMinutes) },
            { locale },
          )}
        </dd>
      </div>
    </dl>

    {#if links.length > 0}
      <Toc label={m.docs_on_this_page(undefined, { locale })} {links} />
    {/if}
  </aside>

  <article lang={data.post.fallback ? 'en' : undefined}>
    {#key data.post.slug}
      <Document document={data.post.document} />
    {/key}

    {#if data.newer || data.older}
      <nav class="around">
        {#if data.newer}
          <a href={localizeHref(`/blog/${data.newer.slug}`, { locale })}>
            <span class="label">
              <ArrowLeft size={12} strokeWidth={1.75} aria-hidden="true" />
              {m.blog_newer(undefined, { locale })}
            </span>
            {data.newer.title}
          </a>
        {/if}
        {#if data.older}
          <a
            class="older"
            href={localizeHref(`/blog/${data.older.slug}`, { locale })}
          >
            <span class="label">
              {m.blog_older(undefined, { locale })}
              <ArrowRight size={12} strokeWidth={1.75} aria-hidden="true" />
            </span>
            {data.older.title}
          </a>
        {/if}
      </nav>
    {/if}
  </article>
</div>

<style>
  .post {
    display: grid;
    grid-template-columns: 13rem minmax(0, 1fr);
    gap: clamp(1.5rem, 4vw, 3rem);
    padding: clamp(1.75rem, 4vw, 2.5rem) var(--pad) 4rem;
  }

  .rail {
    position: sticky;
    top: calc(var(--header) + 1.5rem);
    display: grid;
    align-content: start;
    gap: 1.25rem;
    align-self: start;
  }

  .back {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    justify-self: start;
    padding: 0.35rem 0.65rem;
    margin-left: -0.65rem;
    border-radius: 6px;
    font-size: var(--text-sm);
    font-weight: 600;
    color: var(--ink-soft);
    text-decoration: none;
    transition:
      background-color var(--quick),
      color var(--quick);
  }

  .back:hover {
    background: var(--hover);
    color: var(--ink-strong);
  }

  .facts {
    display: grid;
    gap: 0.45rem;
    margin: 0;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--hairline);
    font-size: var(--text-sm);
    color: var(--ink-soft);
  }

  .facts div {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .facts dd {
    margin: 0;
  }

  .around {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
    max-width: var(--measure);
    margin-top: 3rem;
  }

  .around a {
    display: grid;
    gap: 0.25rem;
    padding: 0.9rem 1.1rem;
    border: 1px solid var(--hairline);
    border-radius: 8px;
    font-weight: 600;
    color: var(--ink-strong);
    text-decoration: none;
    transition:
      background-color var(--quick),
      border-color var(--quick);
  }

  .around a:hover {
    border-color: var(--track);
    background: var(--hover);
  }

  .around .label {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
  }

  .around .older {
    grid-column: 2;
    text-align: right;
  }

  .around .older .label {
    justify-content: flex-end;
  }

  @media (max-width: 56rem) {
    .post {
      grid-template-columns: 1fr;
    }

    .rail {
      position: static;
      padding-bottom: 1.25rem;
      border-bottom: 1px solid var(--hairline);
    }

    .facts {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem 1.25rem;
      padding-bottom: 0;
      border-bottom: 0;
    }
  }
</style>

import { htmlLang, type Locale } from '#lib/i18n/locale.ts'
import { m } from '#lib/paraglide/messages.js'
import { localizeHref } from '#lib/paraglide/runtime.js'
import { release } from '#lib/release/release.ts'

export const siteOrigin = 'https://incipit.elm.fm'

const author = {
  '@type': 'Person',
  'name': 'Yu (Caelyreth)',
  'url': 'https://github.com/caelyreth',
} as const

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replaceAll('<', '\\u003c')
}

export function websiteSchema(locale: Locale): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    'name': m.meta_name(undefined, { locale }),
    'url': `${siteOrigin}${localizeHref('/', { locale })}`,
    'inLanguage': htmlLang[locale],
    'description': m.meta_description(undefined, { locale }),
    'publisher': author,
  }
}

export function softwareApplicationSchema(
  locale: Locale,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    'name': m.meta_name(undefined, { locale }),
    'description': m.meta_description(undefined, { locale }),
    'url': `${siteOrigin}${localizeHref('/', { locale })}`,
    'downloadUrl': `${siteOrigin}${localizeHref('/download', { locale })}`,
    'releaseNotes': `${siteOrigin}${localizeHref('/changelog', { locale })}`,
    'applicationCategory': 'ProductivityApplication',
    'applicationSubCategory': 'Writing Application',
    'operatingSystem': 'macOS, Windows, Linux',
    'softwareVersion': release.version,
    'dateModified': release.date?.slice(0, 10),
    'license': 'https://www.gnu.org/licenses/agpl-3.0.html',
    'isAccessibleForFree': true,
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'USD',
    },
    author,
  }
}

export function blogPostingSchema(input: {
  title: string
  description: string
  date: string
  url: string
  locale: Locale
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    'headline': input.title,
    'description': input.description,
    'datePublished': input.date,
    'dateModified': input.date,
    'inLanguage': htmlLang[input.locale],
    'url': input.url,
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': input.url,
    },
    author,
    'publisher': author,
  }
}

export function faqPageSchema(
  items: readonly { question: string; answerText: string }[],
  url: string,
  locale: Locale,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    url,
    'inLanguage': htmlLang[locale],
    'mainEntity': items.map((item) => ({
      '@type': 'Question',
      'name': item.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': item.answerText,
      },
    })),
  }
}

export function breadcrumbSchema(
  items: readonly { name: string; path: string }[],
  locale: Locale,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': items.map((item, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'name': item.name,
      'item': `${siteOrigin}${localizeHref(item.path, { locale })}`,
    })),
  }
}

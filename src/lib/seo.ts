import type { Metadata } from 'next'
import { getBaseUrl, siteConfig } from '@/config/site'
import { type Locale, routing } from '@/i18n/routing'

function getAlternateLanguages(
  pathname = '',
  customSlugs?: Partial<Record<Locale, string>>,
  baseUrl: string = getBaseUrl(),
): Record<string, string> {
  const defaultLocale = routing.defaultLocale
  const cleanPath = pathname.startsWith('/') ? pathname : pathname ? `/${pathname}` : ''
  const languages: Record<string, string> = {}

  for (const locale of routing.locales) {
    if (customSlugs?.[locale]) {
      const slugPath = customSlugs[locale]?.startsWith('/')
        ? customSlugs[locale]
        : `/${customSlugs[locale]}`
      languages[locale] = `${baseUrl}/${locale}${slugPath}`
    } else {
      languages[locale] = `${baseUrl}/${locale}${cleanPath}`
    }
  }

  const defaultSlugPath = customSlugs?.[defaultLocale]
    ? customSlugs[defaultLocale]?.startsWith('/')
      ? customSlugs[defaultLocale]
      : `/${customSlugs[defaultLocale]}`
    : cleanPath

  languages['x-default'] = `${baseUrl}/${defaultLocale}${defaultSlugPath}`

  return languages
}

const OPEN_GRAPH_LOCALES: Record<Locale, string> = {
  en: 'en_US',
  es: 'es_ES',
  fr: 'fr_FR',
}

/** Open Graph expects `language_TERRITORY` (e.g. `en_US`), not a bare language code. */
function toOpenGraphLocale(locale: string): string {
  return OPEN_GRAPH_LOCALES[locale as Locale] ?? locale
}

export interface PageMetadataParams {
  locale: string
  title: string
  description: string
  pathname?: string
  baseUrl?: string
  image?: string
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
  keywords?: string[]
  type?: 'website' | 'article' | 'profile'
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
  tags?: string[]
  noIndex?: boolean
  customSlugs?: Partial<Record<Locale, string>>
  /** Explicit hreflang map. When provided it replaces the one derived from `pathname`/`customSlugs`. */
  languages?: Record<string, string>
}

export function constructPageMetadata({
  locale,
  title,
  description,
  pathname = '',
  baseUrl,
  image,
  keywords,
  type = 'website',
  publishedTime,
  modifiedTime,
  authors,
  tags,
  noIndex = false,
  customSlugs,
  languages: languagesOverride,
  imageAlt,
  imageWidth = 1200,
  imageHeight = 630,
}: PageMetadataParams): Metadata {
  const resolvedBaseUrl = baseUrl ?? getBaseUrl()
  const cleanPath = pathname.startsWith('/') ? pathname : pathname ? `/${pathname}` : ''
  const currentUrl = `${resolvedBaseUrl}/${locale}${cleanPath}`
  const ogImage = image || `${resolvedBaseUrl}/opengraph-image.jpg`
  const languages =
    languagesOverride ?? getAlternateLanguages(cleanPath, customSlugs, resolvedBaseUrl)
  const ogLocale = toOpenGraphLocale(locale)
  const alternateOgLocales = Object.keys(languages)
    .filter((code) => code !== 'x-default' && code !== locale)
    .map(toOpenGraphLocale)
  const resolvedImageAlt = imageAlt ?? title

  const authorList =
    authors && authors.length > 0
      ? authors.map((name) => ({ name, url: resolvedBaseUrl }))
      : [{ name: siteConfig.author.name, url: resolvedBaseUrl }]

  const metadata: Metadata = {
    title,
    description,
    keywords,
    authors: authorList,
    creator: siteConfig.author.name,
    publisher: siteConfig.name,
    icons: {
      icon: [
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    alternates: {
      canonical: currentUrl,
      languages,
    },
    openGraph: {
      title,
      description,
      url: currentUrl,
      siteName: siteConfig.name,
      locale: ogLocale,
      alternateLocale: alternateOgLocales,
      type,
      images: [
        {
          url: ogImage,
          width: imageWidth,
          height: imageHeight,
          alt: resolvedImageAlt,
        },
      ],
      ...(type === 'article' && {
        publishedTime,
        modifiedTime,
        authors: authors || [siteConfig.author.name],
        tags,
      }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: ogImage, alt: resolvedImageAlt }],
      creator: siteConfig.author.handle,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
  }

  return metadata
}

export interface HomeJsonLdParams {
  locale: string
  description: string
  jobTitle: string
  baseUrl?: string
}

export function buildHomeJsonLd({
  locale,
  description,
  jobTitle,
  baseUrl = getBaseUrl(),
}: HomeJsonLdParams): Record<string, unknown> {
  const homeUrl = `${baseUrl}/${locale}`
  const personId = `${baseUrl}/#person`
  const websiteId = `${baseUrl}/#website`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: baseUrl,
        name: siteConfig.name,
        description,
        inLanguage: [...routing.locales],
        publisher: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: siteConfig.author.name,
        url: homeUrl,
        image: `${baseUrl}/me.webp`,
        jobTitle,
        description,
        email: siteConfig.links.email,
        sameAs: [
          siteConfig.links.github,
          siteConfig.links.linkedin,
          siteConfig.links.youtube,
          siteConfig.links.facebook,
        ],
        knowsAbout: [
          'React',
          'Next.js',
          'TypeScript',
          'Node.js',
          'Full-Stack Web Development',
          'Frontend Architecture',
          'PostgreSQL',
          'Tailwind CSS',
        ],
      },
      {
        '@type': 'ProfilePage',
        '@id': `${homeUrl}#webpage`,
        url: homeUrl,
        name: `${siteConfig.author.name} — ${jobTitle}`,
        inLanguage: locale,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
      },
    ],
  }
}

export interface BreadcrumbItem {
  name: string
  pathname: string
}

export interface BreadcrumbJsonLdParams {
  locale: string
  items: readonly BreadcrumbItem[]
  baseUrl?: string
}

export function buildBreadcrumbJsonLd({
  locale,
  items,
  baseUrl = getBaseUrl(),
}: BreadcrumbJsonLdParams): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const cleanPath =
        item.pathname === '/'
          ? ''
          : item.pathname.startsWith('/')
            ? item.pathname
            : item.pathname
              ? `/${item.pathname}`
              : ''

      return {
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: `${baseUrl}/${locale}${cleanPath}`,
      }
    }),
  }
}

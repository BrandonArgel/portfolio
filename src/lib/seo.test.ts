import { describe, expect, test } from 'bun:test'
import { buildBreadcrumbJsonLd, buildHomeJsonLd } from './seo'

const BASE = 'https://brandonargel.com'

describe('buildBreadcrumbJsonLd', () => {
  test('builds a localized BreadcrumbList with 1-based positions and normalized URLs', () => {
    const data = buildBreadcrumbJsonLd({
      locale: 'es',
      baseUrl: BASE,
      items: [
        { name: 'Inicio', pathname: '/' },
        { name: 'Blog', pathname: '/blog' },
        { name: 'Guía Next.js', pathname: 'blog/guia-nextjs' },
      ],
    })

    expect(data).toEqual({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Inicio',
          item: `${BASE}/es`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Blog',
          item: `${BASE}/es/blog`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Guía Next.js',
          item: `${BASE}/es/blog/guia-nextjs`,
        },
      ],
    })
  })
})

describe('buildHomeJsonLd', () => {
  test('builds a linked WebSite, Person, and ProfilePage graph', () => {
    const data = buildHomeJsonLd({
      locale: 'en',
      description: 'Portfolio description',
      jobTitle: 'Senior Frontend & Full-Stack Engineer',
      baseUrl: BASE,
    })

    expect(data['@context']).toBe('https://schema.org')
    const graph = data['@graph'] as Array<Record<string, unknown>>
    expect(graph).toHaveLength(3)
    expect(graph[0]?.['@type']).toBe('WebSite')
    expect(graph[1]?.['@type']).toBe('Person')
    expect(graph[1]?.['@id']).toBe(`${BASE}/#person`)
    expect(graph[1]?.url).toBe(`${BASE}/en`)
    expect(graph[2]?.['@type']).toBe('ProfilePage')
  })
})

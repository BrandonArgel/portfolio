import type { MetadataRoute } from 'next'
import { getBaseUrl } from '@/config/site'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getBaseUrl()

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/api/og'],
        disallow: [
          '/api/',
          '/dashboard/',
          '/*/dashboard/',
          '/login',
          '/*/login',
          '/register',
          '/*/register',
          '/*/account',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}

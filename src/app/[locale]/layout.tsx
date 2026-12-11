import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { getMessages, getTimeZone, getTranslations } from 'next-intl/server'
import NextTopLoader from 'nextjs-toploader'
import type { ReactNode } from 'react'
import { CookieBanner } from '@/components/layout/cookies-banner'
import { getBaseUrl, siteConfig } from '@/config/site'
import { routing } from '@/i18n/routing'
import { AppProvider } from '@/providers/app-provider'
import '../globals.css'

interface RootLayoutProps {
  children: ReactNode
  params: Promise<{ locale: string }>
}

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta-sans',
  display: 'swap',
})

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.root' })
  const baseUrl = getBaseUrl()

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: t('title'),
      template: `%s | ${siteConfig.name}`,
    },
    description: t('description'),
    keywords: t('keywords').split(', '),
    authors: [{ name: siteConfig.author.name, url: baseUrl }],
    creator: siteConfig.author.name,
    publisher: siteConfig.name,
    icons: {
      icon: [
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    robots: {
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
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  const [messages, timeZone] = await Promise.all([getMessages(), getTimeZone()])
  return (
    <html
      lang={locale}
      className={`${plusJakarta.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head />
      <body className="min-h-dvh flex flex-col">
        <NextTopLoader showSpinner={false} color="#1447e6" height={3} />
        <AppProvider locale={locale} messages={messages} timeZone={timeZone}>
          <CookieBanner />
          {children}
        </AppProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}

import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { JsonLd } from '@/components/seo/json-ld'
import { AboutSection } from '@/features/about'
import { buildBreadcrumbJsonLd, constructPageMetadata } from '@/lib/seo'

export const revalidate = 86400

interface AboutPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.about' })

  return constructPageMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    pathname: '/about',
  })
}

export default async function AboutPage({ params }: AboutPageProps) {
  const [{ locale }, tNav] = await Promise.all([params, getTranslations('components.nav')])

  const breadcrumbJsonLd = buildBreadcrumbJsonLd({
    locale,
    items: [
      { name: tNav('home'), pathname: '/' },
      { name: tNav('about'), pathname: '/about' },
    ],
  })

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <AboutSection />
    </>
  )
}

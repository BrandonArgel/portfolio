import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { JsonLd } from '@/components/seo/json-ld'
import { ContactSection } from '@/features/contact'
import { buildBreadcrumbJsonLd, constructPageMetadata } from '@/lib/seo'

export const revalidate = 86400

interface ContactPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: ContactPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.contact' })

  return constructPageMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    pathname: '/contact',
  })
}

export default async function ContactPage({ params }: ContactPageProps) {
  const [{ locale }, tNav] = await Promise.all([params, getTranslations('components.nav')])

  const breadcrumbJsonLd = buildBreadcrumbJsonLd({
    locale,
    items: [
      { name: tNav('home'), pathname: '/' },
      { name: tNav('contact'), pathname: '/contact' },
    ],
  })

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <ContactSection />
    </>
  )
}

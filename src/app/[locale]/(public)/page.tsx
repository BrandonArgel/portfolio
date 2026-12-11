import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { JsonLd } from '@/components/seo/json-ld'
import { RecentPostsSection } from '@/features/blog'
import { ContactSection } from '@/features/contact'
import { HeroSection } from '@/features/hero'
import { ServicesSection } from '@/features/services'
import { TestimonialsSection } from '@/features/testimonials'
import { buildHomeJsonLd, constructPageMetadata } from '@/lib/seo'

export const revalidate = 3600

interface HomePageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.root' })

  return constructPageMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    keywords: t('keywords').split(', '),
    pathname: '',
    type: 'profile',
  })
}

export default async function HomePage({ params }: HomePageProps) {
  const [{ locale }, t] = await Promise.all([params, getTranslations('metadata.root')])

  const jsonLd = buildHomeJsonLd({
    locale,
    description: t('description'),
    jobTitle: t('job_title'),
  })

  return (
    <>
      <JsonLd data={jsonLd} />
      <HeroSection />
      <ServicesSection />
      <TestimonialsSection />
      <RecentPostsSection />
      <ContactSection />
    </>
  )
}

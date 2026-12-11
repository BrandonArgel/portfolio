import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { JsonLd } from '@/components/seo/json-ld'
import { ResumePageView } from '@/features/resume'
import { buildBreadcrumbJsonLd, constructPageMetadata } from '@/lib/seo'

export const revalidate = 86400

interface ResumePageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: ResumePageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.resume' })

  return constructPageMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    pathname: '/resume',
    type: 'profile',
  })
}

export default async function ResumePage({ params }: ResumePageProps) {
  const [{ locale }, tNav] = await Promise.all([params, getTranslations('components.nav')])

  const breadcrumbJsonLd = buildBreadcrumbJsonLd({
    locale,
    items: [
      { name: tNav('home'), pathname: '/' },
      { name: tNav('resume'), pathname: '/resume' },
    ],
  })

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <ResumePageView />
    </>
  )
}

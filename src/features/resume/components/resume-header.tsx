import { ArrowRight, Download, Globe, Mail, MapPin, Phone } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { GitHubIcon, LinkedInIcon } from '@/assets/icons/social'
import { Badge } from '@/components/ui/badge'
import { buttonVariants, LinkButton } from '@/components/ui/button'
import { PingDot } from '@/components/ui/ping-dot'
import { cn } from '@/lib/utils'
import {
  RESUME_CONTACT_LINKS,
  RESUME_FULL_NAME,
  RESUME_PDF_FILENAME,
  RESUME_PDF_PATH,
} from '../constants/resume-data'
import type { ResumeContactLink } from '../types'

function ContactIcon({ id }: { id: ResumeContactLink['id'] }) {
  switch (id) {
    case 'website':
      return <Globe className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
    case 'email':
      return <Mail className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
    case 'github':
      return <GitHubIcon className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
    case 'linkedin':
      return <LinkedInIcon className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
    case 'phone':
      return <Phone className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
    case 'location':
      return <MapPin className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
  }
}

export async function ResumeHeader() {
  const t = await getTranslations('features.resume')

  return (
    <header className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-3">
          <Badge variant="softPrimary" size="lg" className="w-fit">
            <PingDot className="mr-1" />
            {t('header.badge')}
          </Badge>

          <div className="space-y-1.5">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {RESUME_FULL_NAME}
            </h1>
            <p className="text-base font-medium text-primary sm:text-lg">{t('header.role')}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
          <a
            href={RESUME_PDF_PATH}
            download={RESUME_PDF_FILENAME}
            className={cn(buttonVariants({ variant: 'outline', size: 'default' }), 'gap-2')}
          >
            <Download className="size-4" aria-hidden="true" />
            <span>{t('actions.download_cv')}</span>
          </a>
          <LinkButton href="/contact" variant="default" size="default" className="gap-2">
            <span>{t('actions.contact')}</span>
            <ArrowRight className="size-4" />
          </LinkButton>
        </div>
      </div>

      <ul
        aria-label={t('header.contact_aria')}
        className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
      >
        {RESUME_CONTACT_LINKS.map((item) => (
          <li key={item.id}>
            {item.href ? (
              <a
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-muted/40 px-2.5 py-1.5 text-xs font-medium text-foreground/85 transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
              >
                <ContactIcon id={item.id} />
                <span>{item.label}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-muted/40 px-2.5 py-1.5 text-xs font-medium text-foreground/85">
                <ContactIcon id={item.id} />
                <span>{item.label}</span>
              </span>
            )}
          </li>
        ))}
      </ul>

      <div className="space-y-2.5 pt-2">
        <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
          {t('sections.summary')}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t('header.summary')}
        </p>
      </div>
    </header>
  )
}

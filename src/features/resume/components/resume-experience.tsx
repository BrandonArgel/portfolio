import { Briefcase } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { Badge } from '@/components/ui/badge'
import { RESUME_EXPERIENCE } from '../constants/resume-data'

export async function ResumeExperience() {
  const t = await getTranslations('features.resume')

  return (
    <section aria-labelledby="resume-experience-heading" className="space-y-6">
      <div className="space-y-1">
        <h2
          id="resume-experience-heading"
          className="text-lg font-bold tracking-tight text-foreground sm:text-xl"
        >
          {t('sections.experience')}
        </h2>
        <p className="text-sm text-muted-foreground">{t('experience.subtitle')}</p>
      </div>

      <ol className="relative space-y-8 border-l border-border/70 pl-6">
        {RESUME_EXPERIENCE.map((item) => {
          const highlights = t.raw(`experience.items.${item.key}.highlights`) as string[]

          return (
            <li key={item.key} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[calc(1.5rem+13px)] top-0.5 flex size-6 items-center justify-center rounded-full border border-primary/30 bg-background text-primary shadow-xs"
              >
                <Briefcase className="size-3" />
              </span>

              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <h3 className="text-base font-bold text-foreground">
                    {t(`experience.items.${item.key}.role`)}
                  </h3>
                  <Badge
                    variant={item.isCurrent ? 'softPrimary' : 'softBlue'}
                    className="h-auto rounded-md px-2.5 py-0.5 text-xs font-medium"
                  >
                    {t(`experience.items.${item.key}.period`)}
                  </Badge>
                </div>

                <p className="text-sm font-medium text-muted-foreground">{item.company}</p>

                <ul className="mt-1 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {highlights.map((highlightText) => (
                    <li key={highlightText} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/70"
                      />
                      <span>{highlightText}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

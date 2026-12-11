import { GraduationCap } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { Badge } from '@/components/ui/badge'
import { RESUME_EDUCATION } from '../constants/resume-data'

export async function ResumeEducation() {
  const t = await getTranslations('features.resume')

  return (
    <section aria-labelledby="resume-education-heading" className="space-y-6">
      <div className="space-y-1">
        <h2
          id="resume-education-heading"
          className="text-lg font-bold tracking-tight text-foreground sm:text-xl"
        >
          {t('sections.education')}
        </h2>
        <p className="text-sm text-muted-foreground">{t('education.subtitle')}</p>
      </div>

      <ol className="relative space-y-6 border-l border-border/70 pl-6">
        {RESUME_EDUCATION.map((item) => (
          <li key={item.key} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[calc(1.5rem+13px)] top-0.5 flex size-6 items-center justify-center rounded-full border border-primary/30 bg-background text-primary shadow-xs"
            >
              <GraduationCap className="size-3.5" />
            </span>

            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <h3 className="text-base font-bold text-foreground">
                  {t(`education.items.${item.key}.program`)}
                </h3>
                <Badge
                  variant="softBlue"
                  className="h-auto rounded-md px-2.5 py-0.5 text-xs font-medium"
                >
                  {t(`education.items.${item.key}.period`)}
                </Badge>
              </div>

              <p className="text-sm font-medium text-muted-foreground">{item.institution}</p>

              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {t(`education.items.${item.key}.highlight`)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

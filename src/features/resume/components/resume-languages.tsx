import { Globe } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { Badge } from '@/components/ui/badge'
import { RESUME_LANGUAGES } from '../constants/resume-data'

export async function ResumeLanguages() {
  const t = await getTranslations('features.resume')

  return (
    <section aria-labelledby="resume-languages-heading" className="space-y-5">
      <h2
        id="resume-languages-heading"
        className="text-lg font-bold tracking-tight text-foreground sm:text-xl"
      >
        {t('sections.languages')}
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {RESUME_LANGUAGES.map((language) => (
          <div
            key={language.key}
            className="flex items-center justify-between gap-4 rounded-xl border border-border/70 bg-background/60 px-4 py-3.5 dark:bg-card/50"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Globe className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {t(`languages.items.${language.key}.name`)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t(`languages.items.${language.key}.detail`)}
                </p>
              </div>
            </div>

            <Badge
              variant="softPrimary"
              className="h-auto rounded-md px-2.5 py-1 text-xs font-semibold"
            >
              {t(`languages.items.${language.key}.level`)}
            </Badge>
          </div>
        ))}
      </div>
    </section>
  )
}

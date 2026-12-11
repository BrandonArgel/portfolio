import { getTranslations } from 'next-intl/server'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { RESUME_SKILL_GROUPS } from '../constants/resume-data'

export async function ResumeSkills() {
  const t = await getTranslations('features.resume')

  return (
    <section aria-labelledby="resume-skills-heading" className="space-y-5">
      <div className="space-y-1">
        <h2
          id="resume-skills-heading"
          className="text-lg font-bold tracking-tight text-foreground sm:text-xl"
        >
          {t('sections.skills')}
        </h2>
        <p className="text-sm text-muted-foreground">{t('skills.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {RESUME_SKILL_GROUPS.map((group) => {
          const Icon = group.icon

          return (
            <Card
              key={group.key}
              className="rounded-xl border border-border/70 bg-background/60 shadow-none ring-0 transition-colors hover:border-primary/30 dark:bg-card/50"
            >
              <CardHeader className="pb-1">
                <CardTitle className="flex items-center gap-2.5 text-sm font-semibold text-foreground sm:text-base">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span>{t(`skills.categories.${group.key}`)}</span>
                </CardTitle>
              </CardHeader>

              <CardContent>
                <ul className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <Badge
                        variant="outline"
                        className="h-auto rounded-md border-border/70 bg-muted/40 px-2.5 py-1 text-xs font-medium text-foreground/85"
                      >
                        {skill}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </section>
  )
}

import { ExternalLink } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { RESUME_PROJECTS } from '../constants/resume-data'

export async function ResumeProjects() {
  const t = await getTranslations('features.resume')

  return (
    <section aria-labelledby="resume-projects-heading" className="space-y-5">
      <div className="space-y-1">
        <h2
          id="resume-projects-heading"
          className="text-lg font-bold tracking-tight text-foreground sm:text-xl"
        >
          {t('sections.projects')}
        </h2>
        <p className="text-sm text-muted-foreground">{t('projects.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {RESUME_PROJECTS.map((project) => (
          <Card
            key={project.key}
            className="rounded-xl border border-border/70 bg-background/60 shadow-none ring-0 transition-colors hover:border-primary/35 dark:bg-card/50"
          >
            <CardHeader className="pb-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="text-base font-bold text-foreground">
                  {project.name}
                </CardTitle>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-primary transition-opacity hover:underline"
                >
                  <span>{project.displayUrl}</span>
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </CardHeader>

            <CardContent className="space-y-3.5">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t(`projects.items.${project.key}.description`)}
              </p>

              <ul className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <li key={tag}>
                    <Badge
                      variant="outline"
                      className="h-auto rounded-md border-border/70 bg-muted/40 px-2.5 py-0.5 text-xs font-medium text-foreground/85"
                    >
                      {tag}
                    </Badge>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

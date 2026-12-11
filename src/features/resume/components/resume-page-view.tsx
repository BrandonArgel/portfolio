import { Card } from '@/components/ui/card'
import { Section } from '@/components/ui/section'
import { Separator } from '@/components/ui/separator'
import { ResumeEducation } from './resume-education'
import { ResumeExperience } from './resume-experience'
import { ResumeHeader } from './resume-header'
import { ResumeLanguages } from './resume-languages'
import { ResumeProjects } from './resume-projects'
import { ResumeSkills } from './resume-skills'

export function ResumePageView() {
  return (
    <Section withGlow className="my-8 sm:my-12" containerClassName="max-w-4xl">
      <Card className="gap-8 rounded-2xl border border-border/70 bg-card/85 p-6 shadow-sm ring-0 backdrop-blur-sm sm:gap-10 sm:p-10">
        <ResumeHeader />

        <Separator />

        <ResumeSkills />

        <Separator />

        <ResumeExperience />

        <Separator />

        <ResumeEducation />

        <Separator />

        <ResumeProjects />

        <Separator />

        <ResumeLanguages />
      </Card>
    </Section>
  )
}

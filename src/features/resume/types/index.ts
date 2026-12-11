import type { LucideIcon } from 'lucide-react'

export type ResumeSkillCategoryKey =
  | 'frontend_ecosystem'
  | 'api_state'
  | 'backend_databases'
  | 'testing'
  | 'devops_architecture'
  | 'tools_environment'

export interface ResumeSkillGroup {
  key: ResumeSkillCategoryKey
  icon: LucideIcon
  skills: readonly string[]
}

export type ResumeExperienceKey = 'tcs' | 'cognizant' | 'platzi' | 'consultora_blockchain'

export interface ResumeExperienceItem {
  key: ResumeExperienceKey
  company: string
  isCurrent?: boolean
}

export type ResumeEducationKey = 'politecnica' | 'platzi_master'

export interface ResumeEducationItem {
  key: ResumeEducationKey
  institution: string
}

export type ResumeProjectKey = 'brandscope' | 'securitytool'

export interface ResumeProjectItem {
  key: ResumeProjectKey
  name: string
  url: string
  displayUrl: string
  tags: readonly string[]
}

export type ResumeLanguageKey = 'spanish' | 'english'

export interface ResumeLanguageItem {
  key: ResumeLanguageKey
  code: string
}

export interface ResumeContactLink {
  id: 'website' | 'email' | 'github' | 'linkedin' | 'phone' | 'location'
  label: string
  href?: string
  external?: boolean
}

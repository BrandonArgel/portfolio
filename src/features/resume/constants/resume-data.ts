import { Cloud, Code2, Database, Layers, TestTube2, Wrench } from 'lucide-react'
import type {
  ResumeContactLink,
  ResumeEducationItem,
  ResumeExperienceItem,
  ResumeLanguageItem,
  ResumeProjectItem,
  ResumeSkillGroup,
} from '../types'

export const RESUME_FULL_NAME = 'Brandon Argel Verdeja Domínguez'
export const RESUME_PDF_PATH = '/cv/brandon-argel-cv-en.pdf'
export const RESUME_PDF_FILENAME = 'Brandon_Argel_CV.pdf'

export const RESUME_CONTACT_LINKS: readonly ResumeContactLink[] = [
  {
    id: 'website',
    label: 'brandonargel.com',
    href: 'https://brandonargel.com',
    external: true,
  },
  {
    id: 'email',
    label: 'brandargel@gmail.com',
    href: 'mailto:brandargel@gmail.com',
  },
  {
    id: 'github',
    label: 'github.com/BrandonArgel',
    href: 'https://github.com/BrandonArgel',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'linkedin.com/in/brandargel',
    href: 'https://linkedin.com/in/brandargel',
    external: true,
  },
  {
    id: 'phone',
    label: '+52 (33) 27161523',
    href: 'tel:+523327161523',
  },
  {
    id: 'location',
    label: 'Zapopan, Jal. México',
  },
]

export const RESUME_SKILL_GROUPS: readonly ResumeSkillGroup[] = [
  {
    key: 'frontend_ecosystem',
    icon: Code2,
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'SCSS',
      'MUI',
      'i18next',
    ],
  },
  {
    key: 'api_state',
    icon: Layers,
    skills: ['REST', 'GraphQL', 'React Query', 'Redux Toolkit', 'Redux-Saga', 'Zustand'],
  },
  {
    key: 'backend_databases',
    icon: Database,
    skills: ['Node.js', 'NestJS', 'Express', 'Python', 'PostgreSQL', 'MySQL'],
  },
  {
    key: 'testing',
    icon: TestTube2,
    skills: ['Jest', 'Vitest', 'Cypress', 'React Testing Library', 'Playwright'],
  },
  {
    key: 'devops_architecture',
    icon: Cloud,
    skills: ['Docker', 'AWS', 'GitLab CI/CD', 'GitHub Actions'],
  },
  {
    key: 'tools_environment',
    icon: Wrench,
    skills: ['Git', 'Ubuntu', 'Shell Scripting', 'Vite', 'Netlify', 'NPM', 'Bun'],
  },
]

export const RESUME_EXPERIENCE: readonly ResumeExperienceItem[] = [
  {
    key: 'tcs',
    company: 'Tata Consultancy Services',
    isCurrent: true,
  },
  {
    key: 'cognizant',
    company: 'Cognizant Technology Solutions',
  },
  {
    key: 'platzi',
    company: 'Platzi',
  },
  {
    key: 'consultora_blockchain',
    company: 'Consultora Blockchain',
  },
]

export const RESUME_EDUCATION: readonly ResumeEducationItem[] = [
  {
    key: 'politecnica',
    institution: 'Escuela Politécnica Ing. Jorge Matute Remus',
  },
  {
    key: 'platzi_master',
    institution: 'Platzi Master',
  },
]

export const RESUME_PROJECTS: readonly ResumeProjectItem[] = [
  {
    key: 'brandscope',
    name: 'BrandScope',
    url: 'https://brandscope.brandonargel.com',
    displayUrl: 'brandscope.brandonargel.com',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'TMDB API'],
  },
  {
    key: 'securitytool',
    name: 'SecurityTool',
    url: 'https://securitytool.brandonargel.com',
    displayUrl: 'securitytool.brandonargel.com',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Web Crypto API'],
  },
]

export const RESUME_LANGUAGES: readonly ResumeLanguageItem[] = [
  { key: 'spanish', code: 'ES' },
  { key: 'english', code: 'EN' },
]

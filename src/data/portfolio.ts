import type { StaticImageData } from 'next/image'
import prNamNh from '@/assets/home/pr_namnh.png'
import teracomPreview from '@/assets/home/teracom.webp'
import viMessages from '../../messages/vi.json'
import enMessages from '../../messages/en.json'
import zhMessages from '../../messages/zh.json'

export interface SocialLink {
  id: string
  label: string
  url: string
  handle: string
}

export interface ExperienceItemData {
  id: string
  role: string
  company: string
  projectContext?: string
  employmentType: string
  period: string
  startDate: string
  endDate: string
  current?: boolean
  location: string
  summary: string
  achievements: string[]
  techStack: string[]
  relatedProjectId?: string
}

export interface ArchitectureNode {
  id: string
  layer: string
  title: string
  tech: string[]
  description: string
}

export interface ProjectChallenge {
  title: string
  problem: string
  solution: string
}

export interface ProjectMetric {
  value: string
  label: string
  detail: string
}

export type ProjectScreenType =
  | 'map-gis'
  | 'doc-engine'
  | 'ssr-landing'
  | 'cms-workflow'
  | 'rental-map'
  | 'recruitment-portal'

export interface ProjectScreenMock {
  title: string
  caption: string
  type: ProjectScreenType
  highlights: string[]
}

export interface PortfolioProject {
  id: string
  title: string
  shortTitle: string
  tagline: string
  category: string
  clientOrOrg: string
  period: string
  status: string
  teamSize: number
  role: string
  featured: boolean
  accentColor: string
  coverImage?: StaticImageData
  overview: string
  problemStatement: string
  solutionOverview: string
  architecture: {
    badge: string
    summary: string
    nodes: ArchitectureNode[]
    dataFlow: string[]
  }
  responsibilities: string[]
  challenges: ProjectChallenge[]
  metrics: ProjectMetric[]
  techStack: string[]
  links: {
    live?: string
    repo?: string
    repoLabel?: string
  }
  screens: ProjectScreenMock[]
}

export interface SkillBentoGroup {
  id: string
  title: string
  subtitle: string
  description: string
  colSpan: 'lg:col-span-2' | 'lg:col-span-1'
  accent: string
  skills: {
    name: string
    level?: 'Core' | 'Production' | 'Familiar'
  }[]
  highlights: string[]
}

export interface EducationData {
  institution: string
  degree: string
  major: string
  period: string
  gpa: string
  location: string
  highlights: string[]
}

export interface ActivityData {
  title: string
  organization: string
  period: string
  description: string
}

export interface PortfolioConfig {
  personal: {
    fullName: string
    displayName: string
    brand: string
    role: string
    headline: string
    subheadline: string
    shortBio: string
    mission: string
    motto: string
    birthDate: string
    gender: string
    location: string
    email: string
    phone: string
    phoneHref: string
    website: string
    availability: string
    yearsOfExperience: string
    avatar: StaticImageData
    cvPdfPath: string
    codeCard: {
      fileName: string
      lines: { key: string; value: string }[]
    }
  }
  navigation: {
    homeAnchors: {
      id: string
      label: string
      href: string
    }[]
    routes: {
      label: string
      href: string
    }[]
  }
  socials: SocialLink[]
  stats: {
    value: string
    label: string
  }[]
  experiences: ExperienceItemData[]
  projects: PortfolioProject[]
  skillBento: SkillBentoGroup[]
  allTechMarquee: string[]
  education: EducationData[]
  activities: ActivityData[]
  languages: {
    name: string
    proficiency: string
  }[]
  interests: string[]
}

const projectCoverMap: Record<string, StaticImageData> = {
  'teracom-solution': teracomPreview
}

const rawDictionaries = {
  vi: viMessages.Portfolio,
  en: enMessages.Portfolio,
  zh: zhMessages.Portfolio
} as const

export function getPortfolioData(locale: string = 'vi'): PortfolioConfig {
  const raw =
    locale === 'en' ? rawDictionaries.en : locale === 'zh' ? rawDictionaries.zh : rawDictionaries.vi

  return {
    ...raw,
    personal: {
      ...raw.personal,
      avatar: prNamNh
    },
    projects: raw.projects.map((proj) => ({
      ...proj,
      coverImage: projectCoverMap[proj.id],
      screens: proj.screens.map((scr) => ({
        ...scr,
        type: scr.type as ProjectScreenType
      }))
    })),
    skillBento: raw.skillBento.map((group) => ({
      ...group,
      colSpan: group.colSpan as 'lg:col-span-2' | 'lg:col-span-1',
      skills: group.skills.map((s) => ({
        name: s.name,
        level: s.level as 'Core' | 'Production' | 'Familiar' | undefined
      }))
    }))
  }
}

export function getProjectById(projectId: string, locale: string = 'vi'): PortfolioProject | undefined {
  return getPortfolioData(locale).projects.find((p) => p.id === projectId)
}

export function getAdjacentProjects(
  projectId: string,
  locale: string = 'vi'
): {
  prev: PortfolioProject
  next: PortfolioProject
} {
  const projects = getPortfolioData(locale).projects
  const index = projects.findIndex((p) => p.id === projectId)
  const safeIndex = index === -1 ? 0 : index
  const prev = projects[(safeIndex - 1 + projects.length) % projects.length]
  const next = projects[(safeIndex + 1) % projects.length]
  return { prev, next }
}

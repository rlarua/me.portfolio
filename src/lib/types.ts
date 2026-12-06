// src/data/*.json의 타입 정의. 필드 설명은 docs/data-schema.md 참고.

export const PROJECT_CATEGORIES = ['enterprise', 'mobile', 'ai'] as const
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]
export type ProjectFilter = 'all' | ProjectCategory

export const ICON_TYPES = ['Layout', 'Server', 'Database', 'Smartphone', 'Cpu', 'Zap', 'Globe'] as const
export type IconType = (typeof ICON_TYPES)[number]

// --- projects.json ---
export interface ProjectVisual {
  src: string
  caption: string
  description: string
}

export interface FeaturedProject {
  id: number
  title: string
  client: string
  period: string
  siteUrl?: string
  demoUrl?: string
  tags: string[]
  description: string
  category: ProjectCategory
  keyResults: string[]
  visuals?: ProjectVisual[]
}

// --- projectHistory.json ---
export interface HistoryProject {
  title: string
  client: string
  period: string
  desc: string
  tech: string
  iconType: IconType
}

export interface HistoryPhase {
  period: string
  milestone: string
  projects: HistoryProject[]
}

// --- techStacks.json ---
export interface StackGroup {
  name: string
  skills: string[]
  projects: string[]
}

export interface StackCategory {
  category: string
  icon: IconType
  stack: StackGroup[]
}

// --- profile.json ---
export interface TextSegment {
  text: string
  highlight?: boolean
}

export interface Stat {
  label: string
  value: string
  desc: string
}

export interface SectionCopy {
  title: string
  description: string
  disclaimer?: string
}

export interface ProfileData {
  profile: {
    name: string
    initial: string
    title: string
    experience: { value: string; label: string }
    headline: string[]
    motto: string
    description: string
  }
  stats: Stat[]
  navigation: string[]
  sections: {
    skills: SectionCopy
    projects: SectionCopy
    history: SectionCopy
  }
  categories: { value: ProjectFilter; label: string }[]
  philosophy: {
    label: string
    title: string
    lead: TextSegment[][]
    principles: { title: string; desc: string }[]
    quoteLabel: string
    quote: string
  }
  contact: {
    headline: TextSegment[]
    description: string
    github: { url: string; label: string }
    email: { address: string; label: string }
    location: string
    copyrightYear: string
  }
  meta: {
    domain: string
    title: string
    gaId: string
    favicon: string
  }
}

// --- 파생 타입 ---

/** 이력 프로젝트의 위치. 언어가 달라도 같은 프로젝트를 가리킨다. */
export interface HistoryRef {
  phaseIndex: number
  projectIndex: number
}

/** 스택 그룹의 위치. 언어가 달라도 같은 그룹을 가리킨다. */
export interface StackRef {
  categoryIndex: number
  groupIndex: number
}

/** 스택 그룹에 적힌 프로젝트명 하나를 실제 프로젝트로 해석한 결과. */
export interface StackProjectLink {
  name: string
  /** 일치하는 주요 프로젝트의 id. 없으면 null. */
  featuredId: number | null
  /** 일치하는 이력 프로젝트의 위치. 없으면 null. */
  history: HistoryRef | null
}

export interface PortfolioData {
  profile: ProfileData
  featuredProjects: FeaturedProject[]
  history: HistoryPhase[]
  techStacks: StackCategory[]
}

export interface PortfolioSummary {
  featuredProjectCount: number
  historyProjectCount: number
  historyPhaseCount: number
  stackCategoryCount: number
  stackGroupCount: number
  careerStartYear: number
}

import enProfileJson from '@/data/en/profile.json'
import enProjectHistoryJson from '@/data/en/projectHistory.json'
import enProjectsJson from '@/data/en/projects.json'
import enTechStacksJson from '@/data/en/techStacks.json'
import profileJson from '@/data/profile.json'
import projectHistoryJson from '@/data/projectHistory.json'
import projectsJson from '@/data/projects.json'
import techStacksJson from '@/data/techStacks.json'

import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n'
import type {
  FeaturedProject,
  HistoryPhase,
  HistoryProject,
  HistoryRef,
  PortfolioData,
  PortfolioSummary,
  ProfileData,
  ProjectFilter,
  StackCategory,
  StackGroup,
  StackProjectLink,
  StackRef,
} from '@/lib/types'

// JSON import는 category·iconType을 string으로 추론하므로 여기서 한 번만 좁힌다.
// 허용 값 위반과 한/영 구조 불일치는 `npm run validate:data`가 잡는다.
const portfolioByLocale: Record<Locale, PortfolioData> = {
  ko: {
    profile: profileJson as ProfileData,
    featuredProjects: projectsJson as FeaturedProject[],
    history: projectHistoryJson as HistoryPhase[],
    techStacks: techStacksJson as StackCategory[],
  },
  en: {
    profile: enProfileJson as ProfileData,
    featuredProjects: enProjectsJson as FeaturedProject[],
    history: enProjectHistoryJson as HistoryPhase[],
    techStacks: enTechStacksJson as StackCategory[],
  },
}

/** 교차 참조의 기준 데이터. 한국어 원본의 제목으로 매칭한 뒤 위치(id·인덱스)로 연결한다. */
const canonical = portfolioByLocale[DEFAULT_LOCALE]

export function getPortfolioData(locale: Locale = DEFAULT_LOCALE): PortfolioData {
  return portfolioByLocale[locale]
}

export function filterFeaturedProjects(
  projects: FeaturedProject[],
  filter: ProjectFilter,
): FeaturedProject[] {
  return filter === 'all' ? projects : projects.filter((project) => project.category === filter)
}

/** 건수와 경력 시작 연도. 언어와 무관한 값이라 기준 데이터에서 계산한다. */
export function getPortfolioSummary(): PortfolioSummary {
  const startYears = canonical.history
    .map((phase) => Number.parseInt(phase.period, 10))
    .filter((year) => Number.isFinite(year))

  return {
    featuredProjectCount: canonical.featuredProjects.length,
    historyProjectCount: canonical.history.reduce((total, phase) => total + phase.projects.length, 0),
    historyPhaseCount: canonical.history.length,
    stackCategoryCount: canonical.techStacks.length,
    stackGroupCount: canonical.techStacks.reduce((total, category) => total + category.stack.length, 0),
    careerStartYear: Math.min(...startYears),
  }
}

export function getStackGroup(ref: StackRef, locale: Locale = DEFAULT_LOCALE): StackGroup | undefined {
  return portfolioByLocale[locale].techStacks[ref.categoryIndex]?.stack[ref.groupIndex]
}

export function getFeaturedProject(id: number, locale: Locale = DEFAULT_LOCALE): FeaturedProject | undefined {
  return portfolioByLocale[locale].featuredProjects.find((project) => project.id === id)
}

export function getHistoryProject(ref: HistoryRef, locale: Locale = DEFAULT_LOCALE): HistoryProject | undefined {
  return portfolioByLocale[locale].history[ref.phaseIndex]?.projects[ref.projectIndex]
}

/** 이력 항목의 DOM id. 스택에서 이력 항목으로 이동할 때 쓴다. */
export function getHistoryAnchorId(ref: HistoryRef): string {
  return `history-${ref.phaseIndex + 1}-${ref.projectIndex + 1}`
}

/**
 * 스택 그룹에 적힌 프로젝트명을 실제 프로젝트로 해석한다.
 * 매칭은 항상 한국어 원본으로 한다(스택의 프로젝트명은 약칭이라, 제목에 그 이름이 포함되면 같은 프로젝트).
 * 결과는 id·인덱스로 가리키므로 어느 언어에서든 같은 프로젝트로 이어진다.
 */
export function resolveStackProjects(ref: StackRef, locale: Locale = DEFAULT_LOCALE): StackProjectLink[] {
  const canonicalGroup = getStackGroup(ref, DEFAULT_LOCALE)
  const localizedGroup = getStackGroup(ref, locale)
  if (!canonicalGroup || !localizedGroup) return []

  return canonicalGroup.projects.map((canonicalName, index) => {
    const featured = canonical.featuredProjects.find((project) => project.title.includes(canonicalName))

    let history: HistoryRef | null = null
    for (const [phaseIndex, phase] of canonical.history.entries()) {
      const projectIndex = phase.projects.findIndex((project) => project.title.includes(canonicalName))
      if (projectIndex !== -1) {
        history = { phaseIndex, projectIndex }
        break
      }
    }

    return {
      name: localizedGroup.projects[index] ?? canonicalName,
      featuredId: featured?.id ?? null,
      history,
    }
  })
}

/** 주요 프로젝트 하나가 속한 스택 그룹을 찾는다(스택 → 프로젝트 참조의 역방향). */
export function findStackGroupsForFeaturedProject(projectId: number): StackRef[] {
  const refs: StackRef[] = []
  canonical.techStacks.forEach((category, categoryIndex) => {
    category.stack.forEach((_, groupIndex) => {
      const ref = { categoryIndex, groupIndex }
      if (resolveStackProjects(ref).some((link) => link.featuredId === projectId)) {
        refs.push(ref)
      }
    })
  })
  return refs
}

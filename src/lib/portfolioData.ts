import profileJson from '@/data/profile.json'
import projectHistoryJson from '@/data/projectHistory.json'
import projectsJson from '@/data/projects.json'
import techStacksJson from '@/data/techStacks.json'

import type {
  FeaturedProject,
  HistoryPhase,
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
// 허용 값 위반은 `npm run validate:data`가 잡는다.
const portfolioData: PortfolioData = {
  profile: profileJson as ProfileData,
  featuredProjects: projectsJson as FeaturedProject[],
  history: projectHistoryJson as HistoryPhase[],
  techStacks: techStacksJson as StackCategory[],
}

export function getPortfolioData(): PortfolioData {
  return portfolioData
}

export function filterFeaturedProjects(
  projects: FeaturedProject[],
  filter: ProjectFilter,
): FeaturedProject[] {
  return filter === 'all' ? projects : projects.filter((project) => project.category === filter)
}

export function getPortfolioSummary(data: PortfolioData = portfolioData): PortfolioSummary {
  const startYears = data.history
    .map((phase) => Number.parseInt(phase.period, 10))
    .filter((year) => Number.isFinite(year))

  return {
    featuredProjectCount: data.featuredProjects.length,
    historyProjectCount: data.history.reduce((total, phase) => total + phase.projects.length, 0),
    historyPhaseCount: data.history.length,
    stackCategoryCount: data.techStacks.length,
    stackGroupCount: data.techStacks.reduce((total, category) => total + category.stack.length, 0),
    careerStartYear: Math.min(...startYears),
  }
}

export function getStackGroup(ref: StackRef, data: PortfolioData = portfolioData): StackGroup | undefined {
  return data.techStacks[ref.categoryIndex]?.stack[ref.groupIndex]
}

/**
 * 스택 그룹에 적힌 프로젝트명을 실제 프로젝트로 해석한다.
 * 스택의 프로젝트명은 약칭이라, 제목에 그 이름이 포함되면 같은 프로젝트로 본다.
 */
export function resolveStackProjects(
  ref: StackRef,
  data: PortfolioData = portfolioData,
): StackProjectLink[] {
  const group = getStackGroup(ref, data)
  if (!group) return []

  return group.projects.map((name) => {
    const featured = data.featuredProjects.find((project) => project.title.includes(name))

    let history: HistoryRef | null = null
    for (const [phaseIndex, phase] of data.history.entries()) {
      const projectIndex = phase.projects.findIndex((project) => project.title.includes(name))
      if (projectIndex !== -1) {
        history = { phaseIndex, projectIndex }
        break
      }
    }

    return { name, featuredId: featured?.id ?? null, history }
  })
}

/** 주요 프로젝트 하나가 속한 스택 그룹을 찾는다(스택 → 프로젝트 참조의 역방향). */
export function findStackGroupsForFeaturedProject(
  projectId: number,
  data: PortfolioData = portfolioData,
): StackRef[] {
  const refs: StackRef[] = []
  data.techStacks.forEach((category, categoryIndex) => {
    category.stack.forEach((_, groupIndex) => {
      const ref = { categoryIndex, groupIndex }
      if (resolveStackProjects(ref, data).some((link) => link.featuredId === projectId)) {
        refs.push(ref)
      }
    })
  })
  return refs
}

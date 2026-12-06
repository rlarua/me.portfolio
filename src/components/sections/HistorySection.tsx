import { useEffect, useId, useState } from 'react'
import { Search } from 'lucide-react'

import FilterChips from '@/components/features/FilterChips'
import Container from '@/components/layout/Container'
import SectionHeader from '@/components/layout/SectionHeader'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/lib/i18n'
import { getHistoryAnchorId, getPortfolioData } from '@/lib/portfolioData'
import type { HistoryProject, HistoryRef } from '@/lib/types'

interface HistorySectionProps {
  index: number
  /** 처음 그릴 때 스크롤하고 포커스할 항목. 스택 섹션에서 넘어올 때 쓴다. */
  focusRef?: HistoryRef | null
}

type PhaseFilter = 'all' | `phase-${number}`

const matchesQuery = (project: HistoryProject, query: string): boolean => {
  if (query === '') return true
  return [project.title, project.client, project.tech, project.desc].some((field) =>
    field.toLowerCase().includes(query),
  )
}

/** 전체 프로젝트 이력: 시기별 연대기. 시기 필터와 키워드 검색을 제공한다. */
const HistorySection = ({ index, focusRef = null }: HistorySectionProps) => {
  const { locale, t } = useLanguage()
  const { profile, history } = getPortfolioData(locale)
  const searchId = useId()

  const [phaseFilter, setPhaseFilter] = useState<PhaseFilter>('all')
  const [query, setQuery] = useState('')

  // 스택 섹션에서 특정 항목으로 넘어온 경우: 필터가 초기 상태로 다시 그려진 뒤 그 항목을 보여 준다.
  useEffect(() => {
    if (!focusRef) return
    const target = document.getElementById(getHistoryAnchorId(focusRef))
    if (!target) return
    target.scrollIntoView({ block: 'center' })
    target.focus({ preventScroll: true })
  }, [focusRef])

  const normalizedQuery = query.trim().toLowerCase()
  const totalCount = history.reduce((total, phase) => total + phase.projects.length, 0)

  const phaseOptions: { value: PhaseFilter; label: string }[] = [
    { value: 'all', label: t.history.allPhases },
    ...history.map((phase, phaseIndex) => ({ value: `phase-${phaseIndex}` as const, label: phase.period })),
  ]

  // 원래 위치(phaseIndex, projectIndex)를 유지한 채 거른다. 앵커 id가 필터와 무관하게 같아야 한다.
  const visiblePhases = history
    .map((phase, phaseIndex) => ({
      phase,
      phaseIndex,
      projects: phase.projects
        .map((project, projectIndex) => ({ project, projectIndex }))
        .filter(({ project }) => matchesQuery(project, normalizedQuery)),
    }))
    .filter(({ phaseIndex, projects }) => {
      const isPhaseSelected = phaseFilter === 'all' || phaseFilter === `phase-${phaseIndex}`
      return isPhaseSelected && projects.length > 0
    })
  const visibleCount = visiblePhases.reduce((total, { projects }) => total + projects.length, 0)

  const handleReset = () => {
    setPhaseFilter('all')
    setQuery('')
  }

  return (
    <section id="history" className="py-section">
      <Container>
        <SectionHeader index={index} title={profile.sections.history.title} description={profile.sections.history.description} />

        <div className="mt-12 flex flex-col gap-5 md:mt-16 lg:flex-row lg:items-center lg:justify-between">
          <FilterChips label={t.history.phaseFilter} options={phaseOptions} value={phaseFilter} onChange={setPhaseFilter} />
          <div className="relative lg:w-80">
            <label htmlFor={searchId} className="sr-only">
              {t.history.search}
            </label>
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.history.searchPlaceholder}
              className="h-11 w-full rounded-box border border-muted bg-transparent pr-4 pl-11 text-body text-ink placeholder:text-muted"
            />
          </div>
        </div>

        <p aria-live="polite" className="tabular mt-5 text-small text-muted">
          {t.history.resultCount(visibleCount, totalCount)}
        </p>

        {visiblePhases.length === 0 ? (
          <div className="mt-8 border-y border-border py-16 text-center">
            <p className="text-lead text-muted">{t.history.empty}</p>
            <Button className="mt-6" onClick={handleReset}>
              {t.history.reset}
            </Button>
          </div>
        ) : (
          visiblePhases.map(({ phase, phaseIndex, projects }) => (
            <div key={phaseIndex} className="mt-12 grid gap-x-8 gap-y-6 border-t border-border pt-6 md:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <p className="tabular text-small font-semibold text-accent-text">{phase.period}</p>
                <h3 className="mt-2 text-heading font-bold">{phase.milestone}</h3>
                <p className="tabular mt-2 text-small text-muted">{t.history.count(projects.length)}</p>
              </div>

              <ol>
                {projects.map(({ project, projectIndex }) => (
                  <li
                    key={projectIndex}
                    id={getHistoryAnchorId({ phaseIndex, projectIndex })}
                    tabIndex={-1}
                    className="grid scroll-mt-24 gap-x-6 gap-y-2 border-b border-border py-6 first:pt-0 focus:outline-2 focus:outline-offset-4 focus:outline-accent sm:grid-cols-[9rem_minmax(0,1fr)]"
                  >
                    <p className="tabular text-small text-muted">{project.period}</p>
                    <div>
                      <h4 className="text-subheading font-semibold">{project.title}</h4>
                      <p className="mt-1 text-small text-muted">{project.client}</p>
                      <p className="mt-3 text-body">{project.desc}</p>
                      <p className="mt-3 text-small text-muted">
                        <span className="sr-only">{t.history.tech}: </span>
                        {project.tech}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))
        )}

        {profile.sections.history.disclaimer ? (
          <p className="mt-12 border-t border-border pt-6 text-small text-muted">
            * {profile.sections.history.disclaimer}
          </p>
        ) : null}
      </Container>
    </section>
  )
}

export default HistorySection

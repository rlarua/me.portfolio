import { useState } from 'react'
import { ArrowUpRight, Globe, Layers, Play } from 'lucide-react'

import FilterChips from '@/components/features/FilterChips'
import Container from '@/components/layout/Container'
import SectionHeader from '@/components/layout/SectionHeader'
import { Badge } from '@/components/ui/badge'
import { useLanguage } from '@/lib/i18n'
import { filterFeaturedProjects, getPortfolioData } from '@/lib/portfolioData'
import type { ProjectFilter } from '@/lib/types'

interface ProjectsSectionProps {
  index: number
  onOpenProject: (projectId: number) => void
}

/** 주요 프로젝트: 상세 모달로 이어지는 인터랙티브 카드 목록. 일반 이력 리스트와 시각적으로 구분한다. */
const ProjectsSection = ({ index, onOpenProject }: ProjectsSectionProps) => {
  const { locale, t } = useLanguage()
  const { profile, featuredProjects } = getPortfolioData(locale)
  const { sections, categories } = profile

  const [filter, setFilter] = useState<ProjectFilter>('all')

  const filteredProjects = filterFeaturedProjects(featuredProjects, filter)
  const categoryLabels = new Map(categories.map((category) => [category.value, category.label]))

  return (
    <section id="projects" className="py-section">
      <Container>
        <SectionHeader index={index} title={sections.projects.title} description={sections.projects.description} />

        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between md:mt-16">
          <FilterChips label={t.projects.filter} options={categories} value={filter} onChange={setFilter} />
          <p aria-live="polite" className="tabular text-small text-muted">
            {t.projects.count(filteredProjects.length)}
          </p>
        </div>

        <ol className="mt-8 grid gap-4 md:grid-cols-2">
          {filteredProjects.map((project, projectIndex) => {
            const visualCount = project.visuals?.length ?? 0

            return (
              <li key={project.id} className="flex">
                <button
                  type="button"
                  onClick={() => onOpenProject(project.id)}
                  className="group flex w-full flex-col justify-between rounded-box border border-border bg-surface-raised p-6 text-left transition-colors duration-200 hover:border-accent focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="tabular text-caption font-semibold text-muted">
                        {String(projectIndex + 1).padStart(2, '0')} · {categoryLabels.get(project.category)}
                      </span>
                      <span className="tabular text-caption text-muted">{project.period}</span>
                    </div>

                    <h3 className="mt-4 text-heading font-bold text-ink transition-colors duration-200 group-hover:text-accent-text group-focus-visible:text-accent-text">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-small text-muted">{project.client}</p>
                    <p className="mt-4 line-clamp-2 text-body text-muted">{project.description}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {visualCount > 0 ? (
                        <Badge className="inline-flex items-center gap-1.5 text-accent-text">
                          <Layers className="size-3.5" aria-hidden="true" />
                          {t.projects.diagramCount(visualCount)}
                        </Badge>
                      ) : null}
                      {project.demoUrl ? (
                        <Badge className="inline-flex items-center gap-1.5 text-accent-text">
                          <Play className="size-3.5" aria-hidden="true" />
                          {t.projects.demoAvailable}
                        </Badge>
                      ) : null}
                      {project.siteUrl ? (
                        <Badge className="inline-flex items-center gap-1.5">
                          <Globe className="size-3.5" aria-hidden="true" />
                          {t.projects.siteAvailable}
                        </Badge>
                      ) : null}
                    </div>

                    <span className="ml-auto inline-flex items-center gap-1.5 text-small font-semibold text-ink transition-colors duration-200 group-hover:text-accent-text group-focus-visible:text-accent-text">
                      {t.projects.viewDetails}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5"
                      />
                    </span>
                  </div>
                </button>
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}

export default ProjectsSection

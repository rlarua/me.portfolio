import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

import FilterChips from '@/components/features/FilterChips'
import Container from '@/components/layout/Container'
import SectionHeader from '@/components/layout/SectionHeader'
import { useLanguage } from '@/lib/i18n'
import { filterFeaturedProjects, getPortfolioData } from '@/lib/portfolioData'
import type { ProjectFilter } from '@/lib/types'

interface ProjectsSectionProps {
  index: number
  onOpenProject: (projectId: number) => void
}

/** 주요 프로젝트: 카드 대신 큰 글자 목록. 행 전체가 상세 뷰를 여는 버튼이다. */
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

        <ol className="mt-8 border-t border-border">
          {filteredProjects.map((project, projectIndex) => (
            <li key={project.id} className="border-b border-border">
              <button
                type="button"
                onClick={() => onOpenProject(project.id)}
                className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 py-6 text-left transition-colors duration-200 hover:text-accent-text focus-visible:text-accent-text md:grid-cols-[4rem_1fr_auto_auto] md:gap-x-8 md:py-8"
              >
                <span aria-hidden="true" className="tabular text-small text-muted">
                  {String(projectIndex + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0">
                  <span className="block text-heading font-bold">{project.title}</span>
                  <span className="mt-2 block text-small text-muted">{project.client}</span>
                  <span className="tabular mt-1 block text-small text-muted md:hidden">
                    {categoryLabels.get(project.category)} · {project.period}
                  </span>
                </span>
                <span className="tabular hidden text-right text-small text-muted md:block">
                  <span className="block text-ink group-hover:text-accent-text group-focus-visible:text-accent-text">
                    {categoryLabels.get(project.category)}
                  </span>
                  <span className="mt-1 block">{project.period}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-6 self-center text-muted transition-transform duration-300 ease-editorial group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent-text group-focus-visible:translate-x-1 group-focus-visible:-translate-y-1 group-focus-visible:text-accent-text"
                />
              </button>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

export default ProjectsSection

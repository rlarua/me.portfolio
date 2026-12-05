import { useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

import Container from '@/components/layout/Container'
import SectionHeader from '@/components/layout/SectionHeader'
import { Badge } from '@/components/ui/badge'
import { getIcon } from '@/lib/iconMap'
import { useLanguage } from '@/lib/i18n'
import { getPortfolioData, resolveStackProjects } from '@/lib/portfolioData'
import type { HistoryRef, StackRef } from '@/lib/types'
import { cn } from '@/lib/utils'

interface TechStackSectionProps {
  index: number
  onOpenProject: (projectId: number) => void
  onGoToHistory: (ref: HistoryRef) => void
}

const getPanelId = (ref: StackRef) => `stack-panel-${ref.categoryIndex}-${ref.groupIndex}`

const projectLinkClassName =
  'group flex w-full items-center justify-between gap-4 border-b border-border py-3 text-left text-body transition-colors duration-200 hover:text-accent-text focus-visible:text-accent-text'

/** 기술 스택 탐색: 그룹을 고르면 세부 스킬과 연관 프로젝트가 그 자리에서 펼쳐진다. */
const TechStackSection = ({ index, onOpenProject, onGoToHistory }: TechStackSectionProps) => {
  const { locale, t } = useLanguage()
  const { profile, techStacks } = getPortfolioData(locale)

  // 한 번에 한 그룹만 펼친다. 처음에는 첫 그룹을 열어 둬 내용이 있다는 것을 보여 준다.
  const [openRef, setOpenRef] = useState<StackRef | null>({ categoryIndex: 0, groupIndex: 0 })

  return (
    <section id="skills" className="py-section">
      <Container>
        <SectionHeader index={index} title={profile.sections.skills.title} description={profile.sections.skills.description} />

        <div className="mt-12 md:mt-16">
          {techStacks.map((category, categoryIndex) => {
            const Icon = getIcon(category.icon)
            const openGroupIndex = openRef?.categoryIndex === categoryIndex ? openRef.groupIndex : null
            const openGroup = openGroupIndex === null ? undefined : category.stack[openGroupIndex]
            const openGroupRef = openGroupIndex === null ? null : { categoryIndex, groupIndex: openGroupIndex }

            return (
              <div
                key={category.category}
                className="grid gap-x-8 gap-y-5 border-t border-border py-8 last:border-b md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
              >
                <h3 className="flex items-center gap-3 self-start text-heading font-bold">
                  <Icon className="size-6 shrink-0 text-accent-text" aria-hidden="true" />
                  {category.category}
                </h3>

                <div>
                  <ul className="flex flex-wrap gap-2">
                    {category.stack.map((group, groupIndex) => {
                      const ref = { categoryIndex, groupIndex }
                      const isOpen = openGroupIndex === groupIndex
                      return (
                        <li key={group.name}>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={getPanelId(ref)}
                            onClick={() => setOpenRef(isOpen ? null : ref)}
                            className={cn(
                              'inline-flex h-11 items-center gap-2 rounded-full border px-4 text-small font-semibold transition-colors duration-200',
                              isOpen
                                ? 'border-accent bg-accent text-on-accent'
                                : 'border-border text-ink hover:border-ink',
                            )}
                          >
                            {group.name}
                            <span className={cn('tabular font-normal', isOpen ? 'text-on-accent' : 'text-muted')}>
                              {group.skills.length}
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>

                  {openGroup && openGroupRef ? (
                    <div id={getPanelId(openGroupRef)} className="mt-8 grid animate-fade-in gap-8">
                      <div>
                        <h4 className="text-caption font-semibold text-muted uppercase">{t.stacks.skills}</h4>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {openGroup.skills.map((skill) => (
                            <li key={skill}>
                              <Badge>{skill}</Badge>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-caption font-semibold text-muted uppercase">{t.stacks.relatedProjects}</h4>
                        <ul className="mt-1 grid gap-x-8 sm:grid-cols-2">
                          {resolveStackProjects(openGroupRef, locale).map((link) => {
                            const { featuredId, history } = link
                            return (
                              <li key={link.name}>
                                {featuredId !== null ? (
                                  // 주요 프로젝트는 상세 뷰로 연다.
                                  <button
                                    type="button"
                                    aria-label={t.stacks.openProject(link.name)}
                                    onClick={() => onOpenProject(featuredId)}
                                    className={projectLinkClassName}
                                  >
                                    {link.name}
                                    <ArrowUpRight className="size-4 shrink-0 text-muted group-hover:text-accent-text" aria-hidden="true" />
                                  </button>
                                ) : history !== null ? (
                                  // 이력에만 있는 프로젝트는 전체 이력의 해당 항목으로 이동한다.
                                  <button
                                    type="button"
                                    aria-label={t.stacks.goToHistory(link.name)}
                                    onClick={() => onGoToHistory(history)}
                                    className={projectLinkClassName}
                                  >
                                    {link.name}
                                    <ArrowDown className="size-4 shrink-0 text-muted group-hover:text-accent-text" aria-hidden="true" />
                                  </button>
                                ) : (
                                  <span className="block border-b border-border py-3 text-body text-muted">{link.name}</span>
                                )}
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default TechStackSection

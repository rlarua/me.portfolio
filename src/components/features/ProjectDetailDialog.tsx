import type { RefObject } from 'react'
import { ArrowUpRight } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useLanguage } from '@/lib/i18n'
import { getFeaturedProject, getPortfolioData } from '@/lib/portfolioData'

interface ProjectDetailDialogProps {
  /** 열어 둘 주요 프로젝트의 id. null이면 닫힘. */
  projectId: number | null
  onClose: () => void
  /** 닫은 뒤 포커스를 돌려줄 요소(상세 뷰를 연 버튼). */
  returnFocusRef: RefObject<HTMLElement | null>
}

/** 주요 프로젝트 상세: 전체 설명, 주요 성과, 기술 스택, 고객사·기간, 사이트 링크. */
const ProjectDetailDialog = ({ projectId, onClose, returnFocusRef }: ProjectDetailDialogProps) => {
  const { locale, t } = useLanguage()
  const project = projectId === null ? undefined : getFeaturedProject(projectId, locale)
  const { categories } = getPortfolioData(locale).profile
  const categoryLabel = categories.find((category) => category.value === project?.category)?.label

  return (
    <Dialog open={project !== undefined} onOpenChange={(open) => !open && onClose()}>
      {project ? (
        <DialogContent
          closeLabel={t.close}
          // Radix는 DialogTrigger로 연 경우에만 포커스를 되돌린다. 여기서는 상태로 열기 때문에 직접 되돌린다.
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            returnFocusRef.current?.focus()
          }}
        >
          <DialogHeader>
            <DialogTitle>{project.title}</DialogTitle>
            <DialogDescription>{project.client}</DialogDescription>
          </DialogHeader>

          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-5">
            <div>
              <dt className="text-caption font-semibold text-muted uppercase">{t.projects.period}</dt>
              <dd className="tabular mt-1 text-body">{project.period}</dd>
            </div>
            <div>
              <dt className="text-caption font-semibold text-muted uppercase">{t.projects.category}</dt>
              <dd className="mt-1 text-body">{categoryLabel}</dd>
            </div>
          </dl>

          <p className="mt-8 text-body">{project.description}</p>

          <h3 className="mt-10 text-caption font-semibold text-muted uppercase">{t.projects.keyResults}</h3>
          <ul className="mt-3">
            {project.keyResults.map((result) => (
              <li key={result} className="border-t border-border py-3 text-body last:border-b">
                {result}
              </li>
            ))}
          </ul>

          <h3 className="mt-10 text-caption font-semibold text-muted uppercase">{t.projects.tags}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag}>
                <Badge>{tag}</Badge>
              </li>
            ))}
          </ul>

          {project.siteUrl ? (
            <Button asChild variant="primary" className="mt-10">
              <a href={project.siteUrl} target="_blank" rel="noopener noreferrer">
                {t.projects.visitSite}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
          ) : null}
        </DialogContent>
      ) : null}
    </Dialog>
  )
}

export default ProjectDetailDialog

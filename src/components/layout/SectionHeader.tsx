import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  /** 섹션 순번. "01"처럼 두 자리로 표시한다. */
  index: number
  title: string
  /** 제목 위의 작은 라벨. */
  eyebrow?: string
  description?: string
  /** 제목 오른쪽(모바일에서는 아래)에 놓는 보조 영역. 필터 등. */
  children?: ReactNode
  className?: string
}

/** 큰 섹션 번호 + 제목. 모든 섹션이 같은 머리 구조를 쓴다. */
const SectionHeader = ({ index, title, eyebrow, description, children, className }: SectionHeaderProps) => {
  return (
    <header className={cn('border-t border-border pt-6', className)}>
      {eyebrow ? <p className="mb-4 text-caption font-semibold text-muted uppercase">{eyebrow}</p> : null}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex items-baseline gap-5 md:gap-8">
          <span aria-hidden="true" className="tabular text-numeral font-light text-accent-text">
            {String(index).padStart(2, '0')}
          </span>
          <h2 className="text-title font-bold">{title}</h2>
        </div>
        {children ? <div className="md:pb-2">{children}</div> : null}
      </div>
      {description ? <p className="mt-6 max-w-2xl text-lead text-muted">{description}</p> : null}
    </header>
  )
}

export default SectionHeader

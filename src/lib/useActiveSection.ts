import { useEffect, useState } from 'react'

/**
 * 화면 위쪽 기준선에 걸친 섹션의 id를 돌려준다. 내비게이션의 현재 위치 표시에 쓴다.
 * 기준선에 걸친 섹션이 없으면(목록에 없는 섹션을 지나는 중) 마지막 값을 유지한다.
 */
export function useActiveSection(sectionIds: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null)
  const key = sectionIds.join('|')

  useEffect(() => {
    const elements = key
      .split('|')
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length > 0) setActiveId(visible[visible.length - 1].target.id)
      },
      // 화면 높이의 30% 지점에 놓인 가로선과 겹치는 섹션을 현재 섹션으로 본다.
      { rootMargin: '-30% 0px -70% 0px' },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [key])

  return activeId
}

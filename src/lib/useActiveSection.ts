import { useEffect, useState } from 'react'

/**
 * 화면 위쪽 기준선에 걸친 본문 섹션의 id를 돌려준다. 내비게이션의 현재 위치 표시에 쓴다.
 * 메뉴에 없는 섹션도 함께 지켜봐서, 그 섹션을 지나는 동안에는 메뉴의 어떤 항목도 현재로 표시되지 않는다.
 */
export function useActiveSection(): string | null {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('main section[id]')
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length > 0) setActiveId(visible[visible.length - 1].target.id)
      },
      // 화면 높이의 30% 지점에 놓인 가로선과 겹치는 섹션을 현재 섹션으로 본다.
      { rootMargin: '-30% 0px -70% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return activeId
}

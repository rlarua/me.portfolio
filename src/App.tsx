import { useCallback, useEffect, useRef, useState } from 'react'

import ProjectDetailDialog from '@/components/features/ProjectDetailDialog'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import ContactSection from '@/components/sections/ContactSection'
import HeroSection from '@/components/sections/HeroSection'
import HistorySection from '@/components/sections/HistorySection'
import PhilosophySection from '@/components/sections/PhilosophySection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import TechStackSection from '@/components/sections/TechStackSection'
import { useLanguage } from '@/lib/i18n'
import { getPortfolioData } from '@/lib/portfolioData'
import type { HistoryRef } from '@/lib/types'

const MAIN_ID = 'main'

/** 페이지 셸: 건너뛰기 링크 → header → main(섹션들) → footer. */
const App = () => {
  const { locale, t } = useLanguage()
  const { meta } = getPortfolioData(locale).profile

  // 문서 제목을 현재 언어에 맞춘다.
  useEffect(() => {
    document.title = meta.title
  }, [meta.title])

  // 상세 뷰는 프로젝트 목록과 스택 섹션 양쪽에서 열 수 있어 여기서 상태를 든다.
  const [openProjectId, setOpenProjectId] = useState<number | null>(null)
  const projectTriggerRef = useRef<HTMLElement | null>(null)

  const handleOpenProject = useCallback((projectId: number) => {
    // 닫은 뒤 포커스를 되돌릴 수 있도록, 상세 뷰를 연 요소를 기억해 둔다.
    projectTriggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setOpenProjectId(projectId)
  }, [])

  // 스택 섹션에서 이력 항목으로 이동할 때 쓴다.
  const [historyFocus, setHistoryFocus] = useState<{ ref: HistoryRef | null; token: number }>({ ref: null, token: 0 })
  const handleGoToHistory = useCallback((ref: HistoryRef) => {
    setHistoryFocus((previous) => ({ ref, token: previous.token + 1 }))
  }, [])

  return (
    <>
      <a
        href={`#${MAIN_ID}`}
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-50 focus-visible:rounded-box focus-visible:bg-accent focus-visible:px-4 focus-visible:py-3 focus-visible:text-small focus-visible:font-semibold focus-visible:text-on-accent"
      >
        {t.skipToContent}
      </a>
      <SiteHeader />
      <main id={MAIN_ID} tabIndex={-1} className="outline-none">
        <HeroSection />
        <TechStackSection index={1} onOpenProject={handleOpenProject} onGoToHistory={handleGoToHistory} />
        <ProjectsSection index={2} onOpenProject={handleOpenProject} />
        {/* key가 바뀌면 이력 섹션이 필터 초기 상태로 다시 그려져, 이동할 항목이 반드시 보인다. */}
        <HistorySection key={historyFocus.token} index={3} focusRef={historyFocus.ref} />
        <PhilosophySection index={4} />
        <ContactSection />
      </main>
      <SiteFooter />
      <ProjectDetailDialog
        projectId={openProjectId}
        onClose={() => setOpenProjectId(null)}
        returnFocusRef={projectTriggerRef}
      />
    </>
  )
}

export default App

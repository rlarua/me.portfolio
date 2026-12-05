import { useCallback, useRef, useState } from 'react'

import ProjectDetailDialog from '@/components/features/ProjectDetailDialog'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import ContactSection from '@/components/sections/ContactSection'
import HeroSection from '@/components/sections/HeroSection'
import LegacySections from '@/components/sections/LegacySections.jsx'
import PhilosophySection from '@/components/sections/PhilosophySection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import { useLanguage } from '@/lib/i18n'

const MAIN_ID = 'main'

/** 페이지 셸: 건너뛰기 링크 → header → main(섹션들) → footer. */
const App = () => {
  const { t } = useLanguage()
  // 상세 뷰는 프로젝트 목록과 스택 섹션 양쪽에서 열 수 있어 여기서 상태를 든다.
  const [openProjectId, setOpenProjectId] = useState<number | null>(null)
  const projectTriggerRef = useRef<HTMLElement | null>(null)

  const handleOpenProject = useCallback((projectId: number) => {
    // 닫은 뒤 포커스를 되돌릴 수 있도록, 상세 뷰를 연 요소를 기억해 둔다.
    projectTriggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setOpenProjectId(projectId)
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
        <LegacySections part="skills" />
        <ProjectsSection index={2} onOpenProject={handleOpenProject} />
        <LegacySections part="history" />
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

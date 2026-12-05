import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import ContactSection from '@/components/sections/ContactSection'
import HeroSection from '@/components/sections/HeroSection'
import LegacySections from '@/components/sections/LegacySections.jsx'
import PhilosophySection from '@/components/sections/PhilosophySection'
import { useLanguage } from '@/lib/i18n'

const MAIN_ID = 'main'

/** 페이지 셸: 건너뛰기 링크 → header → main(섹션들) → footer. */
const App = () => {
  const { t } = useLanguage()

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
        <LegacySections />
        <PhilosophySection index={4} />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}

export default App

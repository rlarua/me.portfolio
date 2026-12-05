import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'

import Container from '@/components/layout/Container'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/lib/i18n'
import { getPortfolioData } from '@/lib/portfolioData'
import { toggleTheme, useTheme } from '@/lib/theme'
import { useActiveSection } from '@/lib/useActiveSection'
import { cn } from '@/lib/utils'

const MOBILE_MENU_ID = 'mobile-menu'

/** 상단 고정 헤더: 이름, 섹션 링크, 언어·테마 전환, 모바일 메뉴. */
const SiteHeader = () => {
  const { locale, toggleLocale, t } = useLanguage()
  const theme = useTheme()
  const { profile, navigation } = getPortfolioData(locale).profile

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null)

  const navItems = navigation.map((label) => ({ label, id: label.toLowerCase() }))
  const activeSectionId = useActiveSection(navItems.map((item) => item.id))

  // 메뉴를 열면 첫 링크로 포커스를 옮기고, ESC로 닫으면 메뉴 버튼으로 되돌린다.
  useEffect(() => {
    if (!isMenuOpen) return
    firstMenuLinkRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsMenuOpen(false)
      menuButtonRef.current?.focus()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const controls = (
    <>
      <Button variant="ghost" size="sm" lang={t.switchLocaleLang} onClick={toggleLocale}>
        {t.switchLocale}
      </Button>
      <Button
        variant="ghost"
        size="icon"
        aria-label={theme === 'dark' ? t.switchToLight : t.switchToDark}
        onClick={toggleTheme}
      >
        {theme === 'dark' ? (
          <Sun className="size-5" aria-hidden="true" />
        ) : (
          <Moon className="size-5" aria-hidden="true" />
        )}
      </Button>
    </>
  )

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-surface">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#about" className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-box bg-ink text-small font-bold text-surface"
          >
            {profile.initial}
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-body font-bold">{profile.name}</span>
            {/* 좁은 화면에서는 직함을 숨긴다. 같은 내용이 첫 화면 상단에 있다. */}
            <span className="hidden text-caption text-muted normal-case sm:block">{profile.title}</span>
          </span>
        </a>

        <div className="flex items-center gap-1">
          <nav aria-label={t.primaryNav} className="mr-4 hidden md:block">
            <ul className="flex items-center gap-8">
              {navItems.map((item) => {
                const isActive = item.id === activeSectionId
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'border-b-2 py-1 text-small font-semibold transition-colors duration-200 hover:text-ink',
                        isActive ? 'border-accent text-ink' : 'border-transparent text-muted',
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          {controls}

          <Button
            ref={menuButtonRef}
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={isMenuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={isMenuOpen}
            aria-controls={MOBILE_MENU_ID}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </Button>
        </div>
      </Container>

      {isMenuOpen ? (
        <nav id={MOBILE_MENU_ID} aria-label={t.primaryNav} className="border-t border-border md:hidden">
          <Container>
            <ul className="py-2">
              {navItems.map((item, index) => (
                <li key={item.id} className="border-b border-border last:border-b-0">
                  <a
                    ref={index === 0 ? firstMenuLinkRef : undefined}
                    href={`#${item.id}`}
                    aria-current={item.id === activeSectionId ? 'location' : undefined}
                    className="block py-4 text-subheading font-semibold"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      ) : null}
    </header>
  )
}

export default SiteHeader

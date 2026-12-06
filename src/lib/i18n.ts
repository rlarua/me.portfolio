import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

export const LOCALES = ['ko', 'en'] as const
export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'ko'
export const LOCALE_STORAGE_KEY = 'portfolio-locale'

/** 화면 고정 문구. 콘텐츠(프로필·프로젝트)는 src/data의 JSON이 담당한다. */
export interface Dictionary {
  skipToContent: string
  primaryNav: string
  openMenu: string
  closeMenu: string
  switchToLight: string
  switchToDark: string
  /** 언어 전환 버튼의 글자. 전환될 언어의 이름을 그 언어로 적는다. */
  switchLocale: string
  /** switchLocale 글자의 언어 코드. */
  switchLocaleLang: Locale
  close: string
  experienceSince: (year: number) => string
  projects: {
    filter: string
    count: (count: number) => string
    client: string
    period: string
    category: string
    keyResults: string
    tags: string
    visuals: string
    openImage: string
    visitSite: string
    watchDemo: string
    viewDetails: string
    diagramCount: (count: number) => string
    demoAvailable: string
    siteAvailable: string
  }
  stacks: {
    groupCount: (count: number) => string
    skills: string
    relatedProjects: string
    openProject: (title: string) => string
    goToHistory: (title: string) => string
  }
  history: {
    count: (count: number) => string
    phaseFilter: string
    allPhases: string
    search: string
    searchPlaceholder: string
    resultCount: (count: number, total: number) => string
    empty: string
    reset: string
    client: string
    tech: string
  }
}

const dictionaries: Record<Locale, Dictionary> = {
  ko: {
    skipToContent: '본문으로 건너뛰기',
    primaryNav: '주요 메뉴',
    openMenu: '메뉴 열기',
    closeMenu: '메뉴 닫기',
    switchToLight: '라이트 테마로 전환',
    switchToDark: '다크 테마로 전환',
    switchLocale: 'English',
    switchLocaleLang: 'en',
    close: '닫기',
    experienceSince: (year) => `${year}년부터`,
    projects: {
      filter: '프로젝트 분류',
      count: (count) => `${count}건`,
        client: '고객사',
      period: '기간',
      category: '분류',
      keyResults: '주요 성과',
      tags: '기술 스택',
      visuals: '아키텍처 & 시각 자료',
      openImage: '원본 이미지 새 탭에서 보기',
      visitSite: '사이트 열기',
      watchDemo: '데모 영상 보기',
      viewDetails: '상세 보기',
      diagramCount: (count) => `다이어그램 ${count}`,
      demoAvailable: '데모 영상',
      siteAvailable: '라이브 사이트',
    },
    stacks: {
      groupCount: (count) => `${count}개 그룹`,
      skills: '세부 스킬',
      relatedProjects: '연관 프로젝트',
      openProject: (title) => `${title} 상세 보기`,
      goToHistory: (title) => `전체 이력에서 ${title} 보기`,
    },
    history: {
      count: (count) => `${count}건`,
      phaseFilter: '시기',
      allPhases: '전체',
      search: '이력 검색',
      searchPlaceholder: '제목, 고객사, 기술로 검색',
      resultCount: (count, total) => `${total}건 중 ${count}건`,
      empty: '조건에 맞는 프로젝트가 없습니다.',
      reset: '조건 지우기',
      client: '고객사',
      tech: '기술',
    },
  },
  en: {
    skipToContent: 'Skip to content',
    primaryNav: 'Primary',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    switchLocale: '한국어',
    switchLocaleLang: 'ko',
    close: 'Close',
    experienceSince: (year) => `Since ${year}`,
    projects: {
      filter: 'Project category',
      count: (count) => (count === 1 ? '1 project' : `${count} projects`),
        client: 'Client',
      period: 'Period',
      category: 'Category',
      keyResults: 'Key results',
      tags: 'Tech stack',
      visuals: 'Architecture & visuals',
      openImage: 'Open full-size image in new tab',
      visitSite: 'Visit site',
      watchDemo: 'Watch demo',
      viewDetails: 'View details',
      diagramCount: (count) => (count === 1 ? '1 diagram' : `${count} diagrams`),
      demoAvailable: 'Demo video',
      siteAvailable: 'Live site',
    },
    stacks: {
      groupCount: (count) => (count === 1 ? '1 group' : `${count} groups`),
      skills: 'Skills',
      relatedProjects: 'Related projects',
      openProject: (title) => `View details for ${title}`,
      goToHistory: (title) => `See ${title} in the full history`,
    },
    history: {
      count: (count) => (count === 1 ? '1 project' : `${count} projects`),
      phaseFilter: 'Period',
      allPhases: 'All',
      search: 'Search history',
      searchPlaceholder: 'Search by title, client, or tech',
      resultCount: (count, total) => `${count} of ${total}`,
      empty: 'No projects match these conditions.',
      reset: 'Clear conditions',
      client: 'Client',
      tech: 'Tech',
    },
  },
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}

function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

function readStoredLocale(): Locale {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    return isLocale(stored) ? stored : DEFAULT_LOCALE
  } catch {
    return DEFAULT_LOCALE
  }
}

interface LanguageContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
  t: Dictionary
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale)

  // 문서 언어를 현재 언어와 맞춘다(스크린리더 발음, 검색엔진).
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next)
    } catch {
      // 저장소를 쓸 수 없으면 현재 페이지에만 적용한다.
    }
  }, [])

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale: () => setLocale(locale === 'ko' ? 'en' : 'ko'),
      t: dictionaries[locale],
    }),
    [locale, setLocale],
  )

  return createElement(LanguageContext.Provider, { value }, children)
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage는 LanguageProvider 안에서만 쓸 수 있습니다.')
  return context
}

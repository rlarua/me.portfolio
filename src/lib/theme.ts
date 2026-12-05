import { useSyncExternalStore } from 'react'

export const THEMES = ['dark', 'light'] as const
export type Theme = (typeof THEMES)[number]

export const DEFAULT_THEME: Theme = 'dark'
/** index.html의 초기 적용 스크립트와 같은 키를 쓴다. */
export const THEME_STORAGE_KEY = 'portfolio-theme'

const listeners = new Set<() => void>()

function isTheme(value: unknown): value is Theme {
  return typeof value === 'string' && (THEMES as readonly string[]).includes(value)
}

export function getTheme(): Theme {
  const current = document.documentElement.dataset.theme
  return isTheme(current) ? current : DEFAULT_THEME
}

export function setTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // 저장소를 쓸 수 없는 환경(사생활 보호 모드 등)에서는 현재 페이지에만 적용한다.
  }
  listeners.forEach((listener) => listener())
}

export function toggleTheme(): void {
  setTheme(getTheme() === 'dark' ? 'light' : 'dark')
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** 현재 테마를 구독한다. 테마 값 자체는 <html data-theme>이 원본이다. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme, () => DEFAULT_THEME)
}

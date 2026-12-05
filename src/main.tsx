import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'

import './index.css'
import App from './App'
import { LanguageProvider } from '@/lib/i18n'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('#root 요소를 찾을 수 없습니다.')

createRoot(rootElement).render(
  <StrictMode>
    {/* 운영체제의 '움직임 줄이기' 설정을 Framer Motion 애니메이션에도 적용한다. */}
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </MotionConfig>
  </StrictMode>,
)

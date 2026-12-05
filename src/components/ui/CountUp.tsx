import { useEffect, useRef, useState } from 'react'

interface CountUpProps {
  /** "99.9%", "3개월+", "400만+"처럼 숫자로 시작하는 표기. */
  value: string
  className?: string
}

const DURATION_MS = 1200
const easeOut = (progress: number) => 1 - (1 - progress) ** 4

/** 화면에 들어오면 앞쪽 숫자만 0부터 세어 올린다. 숫자로 시작하지 않는 값은 그대로 보여 준다. */
const CountUp = ({ value, className }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null)

  const match = /^(\d+(?:\.\d+)?)(.*)$/.exec(value)
  const target = match ? Number.parseFloat(match[1]) : null
  const decimals = match?.[1].split('.')[1]?.length ?? 0
  const suffix = match?.[2] ?? ''

  // null이면 세는 중이 아니므로 최종값을 그대로 보여 준다.
  const [current, setCurrent] = useState<number | null>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || target === null) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frameId = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const startedAt = performance.now()
        const tick = (now: number) => {
          const progress = Math.min((now - startedAt) / DURATION_MS, 1)
          setCurrent(progress < 1 ? target * easeOut(progress) : null)
          if (progress < 1) frameId = requestAnimationFrame(tick)
        }
        frameId = requestAnimationFrame(tick)
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(element)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frameId)
    }
  }, [target])

  return (
    <span ref={ref} className={className}>
      {/* 세는 동안의 중간값이 읽히지 않도록 스크린리더에는 최종값만 준다. */}
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{current === null ? value : `${current.toFixed(decimals)}${suffix}`}</span>
    </span>
  )
}

export default CountUp

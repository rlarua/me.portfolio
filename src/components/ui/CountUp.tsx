import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

interface CountUpProps {
  /** "99.9%", "3개월+", "400만+"처럼 숫자로 시작하는 표기. */
  value: string
  className?: string
}

/** 앞쪽 숫자만 0부터 세어 올린다. 숫자로 시작하지 않는 값은 그대로 보여 준다. */
const CountUp = ({ value, className }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const shouldReduceMotion = useReducedMotion()

  const match = /^(\d+(?:\.\d+)?)(.*)$/.exec(value)
  const target = match ? Number.parseFloat(match[1]) : null
  const decimals = match?.[1].split('.')[1]?.length ?? 0
  const suffix = match?.[2] ?? ''

  const [current, setCurrent] = useState(0)
  const isAnimated = target !== null && !shouldReduceMotion

  useEffect(() => {
    if (!isAnimated || !isInView || target === null) return
    const controls = animate(0, target, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: setCurrent,
    })
    return () => controls.stop()
  }, [isAnimated, isInView, target])

  return (
    <span ref={ref} className={className}>
      {/* 세는 동안의 중간값이 읽히지 않도록 스크린리더에는 최종값만 준다. */}
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{isAnimated ? `${current.toFixed(decimals)}${suffix}` : value}</span>
    </span>
  )
}

export default CountUp

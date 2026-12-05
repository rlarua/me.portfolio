import { motion, useReducedMotion } from 'framer-motion'

interface RevealTextProps {
  text: string
  /** 첫 어절이 나타나기까지의 지연(초). */
  delay?: number
}

/**
 * 헤드라인을 어절 단위로 아래에서 올려 보여 준다. 줄바꿈 위치와 무관하게 줄마다 차례로 드러나 보인다.
 * 스크린리더에는 원문 한 덩어리만 읽힌다.
 */
const RevealText = ({ text, delay = 0 }: RevealTextProps) => {
  const shouldReduceMotion = useReducedMotion()
  const words = text.split(' ')

  if (shouldReduceMotion) return <>{text}</>

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          // 바깥 span이 가림막 역할을 해 글자가 줄 아래에서 올라오는 것처럼 보인다.
          <span key={index} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, delay: delay + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
              {index < words.length - 1 ? ' ' : ''}
            </motion.span>
          </span>
        ))}
      </span>
    </>
  )
}

export default RevealText

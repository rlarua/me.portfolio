interface RevealTextProps {
  text: string
  /** 첫 어절이 나타나기까지의 지연(초). */
  delay?: number
}

/**
 * 헤드라인을 어절 단위로 아래에서 올려 보여 준다. 줄바꿈 위치와 무관하게 줄마다 차례로 드러나 보인다.
 * 스크린리더에는 원문 한 덩어리만 읽힌다. '움직임 줄이기' 설정에서는 전역 CSS 규칙이 애니메이션을 끈다.
 */
const RevealText = ({ text, delay = 0 }: RevealTextProps) => {
  const words = text.split(' ')

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          // 바깥 span이 가림막 역할을 해 글자가 줄 아래에서 올라오는 것처럼 보인다.
          <span key={index} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <span className="inline-block animate-word-rise" style={{ animationDelay: `${delay + index * 0.07}s` }}>
              {word}
              {index < words.length - 1 ? ' ' : ''}
            </span>
          </span>
        ))}
      </span>
    </>
  )
}

export default RevealText

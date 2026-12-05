import { cn } from '@/lib/utils'
import type { TextSegment } from '@/lib/types'

interface SegmentedTextProps {
  segments: TextSegment[]
  /** 강조 조각에 줄 클래스. */
  highlightClassName?: string
}

/** 일부만 강조된 한 줄의 글. 데이터의 Segment 배열을 그대로 그린다. */
const SegmentedText = ({ segments, highlightClassName }: SegmentedTextProps) => {
  return (
    <>
      {segments.map((segment, index) =>
        segment.highlight ? (
          <strong key={index} className={cn('font-bold text-accent-text', highlightClassName)}>
            {segment.text}
          </strong>
        ) : (
          <span key={index}>{segment.text}</span>
        ),
      )}
    </>
  )
}

export default SegmentedText

import * as React from 'react'

import { cn } from '@/lib/utils'

/** 페이지 공통 폭과 좌우 여백. */
const Container = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('mx-auto w-full max-w-page px-gutter', className)} {...props} />
  ),
)
Container.displayName = 'Container'

export default Container

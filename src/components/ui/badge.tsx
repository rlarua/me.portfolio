import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

// Badge: 기술명·분류 같은 짧은 라벨. 누를 수 없는 정적 요소에만 쓴다.
const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-3 py-1 text-small font-normal whitespace-nowrap',
  {
    variants: {
      variant: {
        outline: 'border-border text-ink',
        muted: 'border-border text-muted',
        accent: 'border-accent-text text-accent-text',
      },
    },
    defaultVariants: {
      variant: 'outline',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(({ className, variant, ...props }, ref) => (
  <span ref={ref} className={cn(badgeVariants({ variant }), className)} {...props} />
))
Badge.displayName = 'Badge'

export { Badge }

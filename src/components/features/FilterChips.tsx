import { cn } from '@/lib/utils'

interface FilterChipsProps<Value extends string> {
  /** 그룹의 접근성 이름. */
  label: string
  options: { value: Value; label: string }[]
  value: Value
  onChange: (value: Value) => void
  className?: string
}

/** 하나만 고르는 필터. 선택 상태는 aria-pressed로 전달한다. */
const FilterChips = <Value extends string>({ label, options, value, onChange, className }: FilterChipsProps<Value>) => {
  return (
    <div role="group" aria-label={label} className={cn('flex flex-wrap gap-2', className)}>
      {options.map((option) => {
        const isSelected = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(option.value)}
            className={cn(
              'inline-flex h-11 items-center rounded-full border px-4 text-small font-semibold transition-colors duration-200',
              isSelected
                ? 'border-accent bg-accent text-on-accent'
                : 'border-border text-muted hover:border-ink hover:text-ink',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export default FilterChips

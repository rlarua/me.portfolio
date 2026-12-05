import { Cpu, Database, Globe, Layout, Server, Smartphone, Zap, type LucideIcon } from 'lucide-react'

import type { IconType } from '@/lib/types'

/** 데이터의 아이콘 이름을 lucide-react 컴포넌트로 바꾼다. */
export const iconMap: Record<IconType, LucideIcon> = {
  Layout,
  Server,
  Database,
  Smartphone,
  Cpu,
  Zap,
  Globe,
}

export function getIcon(iconType: IconType): LucideIcon {
  return iconMap[iconType]
}

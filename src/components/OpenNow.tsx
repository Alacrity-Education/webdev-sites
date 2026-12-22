'use client'

import { openStatus } from '@/lib/dates'
import type { Hours } from '@/lib/types'
import { useNow } from './useNow'

export const OpenNow = ({ hours }: { hours: Hours }) => {
  const now = useNow()
  const s = now ? openStatus(now, hours) : null
  return (
    <p className="open-now" data-open={s?.open ?? undefined}>
      <strong>{s ? s.label : 'Program cu publicul'}</strong>
      <span>{s ? s.detail : 'de luni până vineri'}</span>
    </p>
  )
}

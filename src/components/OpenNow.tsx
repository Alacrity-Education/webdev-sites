'use client'

import { openStatus, type Hours } from '@/lib/dates'
import { useNow } from '@/lib/useNow'

export const OpenNow = ({ hours }: { hours: Hours }) => {
  const now = useNow()
  const s = now ? openStatus(now, hours) : null
  return (
    <p className="open-now" data-open={s?.open ?? undefined}>
      <strong>{s ? s.label : 'Program cu publicul'}</strong>
      <span>{s ? s.detail : 'vezi orarul de mai jos'}</span>
    </p>
  )
}

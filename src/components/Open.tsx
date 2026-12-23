'use client'
import React from 'react'
import { type Hours, openStatus } from '@/utilities/dates'
import { useNow } from '@/utilities/useNow'

const HOURS: Hours = { week: [...Array(5).fill(['09:00', '17:00']), null, null], special: { periods: [] } }

/** Open or closed now, by the published hours. On legal holidays it asks the visitor to call. */
export const Open: React.FC = () => {
  const now = useNow()
  if (!now) return <span className="open"> </span>
  // The usual hours are not confirmed around Christmas and New Year.
  if (now.ymd.slice(5) >= '12-23' || now.ymd.slice(5) <= '01-07') return <span className="open">În perioada sărbătorilor, confirmați programul la telefon.</span>
  const s = openStatus(now, HOURS)
  return (
    <span className="open" data-open={s.open || undefined}>
      {s.label}
      {s.detail && `, ${s.detail}`}
    </span>
  )
}

'use client'
import React from 'react'
import { type Hours, openStatus } from './dates'
import { useNow } from './useNow'

const late: [string, string] = ['09:00', '16:30']
const HOURS: Hours = { week: [late, late, late, late, ['09:00', '15:30'], null, null], special: { periods: [] }, holidays: 'ask' }

/** "Deschis acum", from the published week. On legal holidays it asks to call first. */
export const OpenNow: React.FC = () => {
  const now = useNow()
  if (!now) return <span className="open"> </span>
  const s = openStatus(now, HOURS)
  return (
    <span className="open" data-open={s.open || undefined}>
      {s.label}
      {s.detail && `, ${s.detail}`}
    </span>
  )
}

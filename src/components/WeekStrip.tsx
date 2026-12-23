import React from 'react'
import { DAYS_SHORT } from '@/hours/dates'
import type { Doctor } from '@/types'

/** Monday to Saturday as six small boxes, the consulting days filled in. The same days stand beside it in words. */
export const WeekStrip: React.FC<{ doctors: Doctor[] }> = ({ doctors }) => {
  const days = new Set(doctors.filter((d) => !d.status).flatMap((d) => d.hours.flatMap((h) => h.days)))
  if (!days.size) return null
  return (
    <span aria-hidden="true" className="strip">
      {DAYS_SHORT.slice(0, 6).map((d, i) => (
        <span data-on={days.has(i) || undefined} key={d}>
          {d}
        </span>
      ))}
    </span>
  )
}

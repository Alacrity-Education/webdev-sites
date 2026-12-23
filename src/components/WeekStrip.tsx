'use client'
import React from 'react'
import { DAYS, DAYS_SHORT, isHoliday, weekday } from '@/hours/dates'
import { useNow } from '@/hours/useNow'
import type { Doctor } from '@/types'

const useToday = () => {
  const now = useNow()
  return now && { day: weekday(now.ymd), holiday: isHoliday(now.ymd) }
}

/** Monday to Saturday as six small boxes: the consulting days filled in, today's in red. The same days stand beside it in words. */
export const WeekStrip: React.FC<{ doctors: Doctor[] }> = ({ doctors }) => {
  const today = useToday()
  const days = new Set(doctors.filter((d) => !d.status).flatMap((d) => d.hours.flatMap((h) => h.days)))
  if (!days.size) return null
  return (
    <span aria-hidden="true" className="strip">
      {DAYS_SHORT.slice(0, 6).map((d, i) => (
        <span data-on={days.has(i) || undefined} data-today={(days.has(i) && !today?.holiday && i === today?.day) || undefined} key={d}>
          {d}
        </span>
      ))}
    </span>
  )
}

/** What the red box means, or why there is none today. */
export const StripKey: React.FC = () => {
  const today = useToday()
  if (!today) return <p className="strip-key" />
  if (today.holiday) return <p className="strip-key">Azi este sărbătoare legală: sunați înainte de a veni.</p>
  if (today.day === 6) return <p className="strip-key">Duminica nu sunt consultații în program.</p>
  return (
    <p className="strip-key">
      <span aria-hidden="true" className="strip">
        <span data-on data-today>
          {DAYS_SHORT[today.day]}
        </span>
      </span>{' '}
      Azi, {DAYS[today.day]}: cabinetele marcate cu roșu au program.
    </p>
  )
}

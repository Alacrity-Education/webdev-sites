'use client'
import React from 'react'
import { addDays, isHoliday, openStatus, type Hours } from './dates'
import { useNow } from './useNow'

const DAY: [string, string] = ['08:00', '16:00']

/** Office hours, with legal holidays counted as closed. Empty until the browser knows the time in Romania. */
export const OpenNow: React.FC = () => {
  const now = useNow()
  if (!now) return null
  const days = Array.from({ length: 22 }, (_, i) => addDays(now.ymd, i)).filter(isHoliday)
  const hours: Hours = {
    week: [DAY, DAY, DAY, DAY, DAY, null, null],
    special: { periods: days.map((d) => ({ from: d, to: d, hours: null })) },
  }
  const s = openStatus(now, hours)
  return (
    <span className="open-now" data-open={s.open}>
      {s.label}
      {s.detail && `, ${s.detail.replace('deschidem', 'deschide')}`}
    </span>
  )
}

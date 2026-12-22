'use client'

import React from 'react'

import { DAYS, dayNumber, hoursOn, isHoliday, monthName, openStatus, weekday, type Hours } from './dates'
import { useNow } from './useNow'

/** Programul de azi, în ora României. Până pornește scriptul, rămâne programul obișnuit. */
export const TodayTitle = () => {
  const now = useNow()
  return <h2>{now ? `Azi, ${DAYS[weekday(now.ymd)]}, ${dayNumber(now.ymd)} ${monthName(now.ymd)}` : 'Program de vizitare'}</h2>
}

export const TodayStatus: React.FC<{ week: Hours['week'] }> = ({ week }) => {
  const now = useNow()
  if (!now) return null
  const hours = { week, special: { periods: [] } }
  const today = hoursOn(now.ymd, hours)
  if (today && isHoliday(now.ymd))
    return <p className="status">Sărbătoare legală: programul poate fi altul</p>
  const s = openStatus(now, hours)
  const later = today && s.detail.startsWith('deschidem azi')
  return (
    <p className="status" data-open={s.open || undefined}>
      {s.open ? `Deschis acum, ${s.detail}` : later ? `Azi: ${today[0]} – ${today[1]}` : today ? 'Închis acum' : 'Azi: închis'}
    </p>
  )
}

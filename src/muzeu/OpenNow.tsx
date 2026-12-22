'use client'
import React from 'react'
import { addDays, hoursOn, isHoliday, openStatus, type Hours } from './dates'
import { useNow } from './useNow'

/** Days when museums usually shorten their hours; no 2026 holiday hours are published. */
const unsure = (ymd: string) => isHoliday(ymd) || ['12-24', '12-31'].includes(ymd.slice(5))

/** "Deschis acum" from the published weekly hours, in Romanian time. Empty until the browser knows the time. */
export const OpenNow: React.FC<{ hours: Hours }> = ({ hours }) => {
  const now = useNow()
  if (!now) return <span className="open-now is-empty">{' '}</span>
  if (unsure(now.ymd)) return <span className="open-now">Zi de sărbătoare: sunați înainte de vizită</span>
  const s = openStatus(now, hours)
  let detail = s.detail
  if (!s.open && !detail.includes('azi')) {
    let next = addDays(now.ymd, 1)
    while (!hours.week[(new Date(`${next}T12:00:00Z`).getUTCDay() + 6) % 7]) next = addDays(next, 1)
    if (unsure(next) || !hoursOn(next, hours)) detail = 'urmează o zi de sărbătoare, sunați înainte'
  }
  return (
    <span className={`open-now${s.open ? ' is-open' : ''}`}>
      {s.label}, {detail.replace(/\b0(\d:)/, '$1')}
    </span>
  )
}

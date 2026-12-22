'use client'
import React from 'react'
import { addDays, hoursOn, isHoliday, openStatus, type Hours } from './dates'
import { useNow } from './useNow'

/**
 * "Deschis acum" from the published weekly hours, in Romanian time. The museum
 * publishes no hours for public holidays, so on those days this says to call.
 * Nothing is shown until the browser knows the time. `callFirst` adds a reminder
 * for museums whose page warns about closures or a move.
 */
export const OpenNow: React.FC<{ hours: Hours; short?: boolean; callFirst?: boolean }> = ({ hours, short, callFirst }) => {
  const now = useNow()
  const call = callFirst && <span className="call-first">Sunați înainte de vizită</span>
  if (!now)
    return (
      <>
        <span className="open-now is-empty">{' '}</span>
        {call}
      </>
    )
  if (isHoliday(now.ymd)) return <span className="open-now">Sărbătoare legală: sunați înainte</span>
  const s = openStatus(now, hours)
  let detail = s.detail
  if (!s.open && !detail.includes('azi')) {
    let next = addDays(now.ymd, 1)
    while (!hoursOn(next, hours)) next = addDays(next, 1)
    if (isHoliday(next)) detail = 'urmează o sărbătoare legală, sunați înainte'
  }
  return (
    <>
      <span className={`open-now${s.open ? ' is-open' : ''}`}>
        {s.label}
        {(!short || s.open) && `, ${detail.replace(/\b0(\d:)/, '$1')}`}
      </span>
      {call}
    </>
  )
}

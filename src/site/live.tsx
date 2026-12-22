'use client'

import React from 'react'

import { addDays, DAYS, dayNumber, isHoliday, monthName, weekday } from './dates'
import type { Period } from './types'
import { useNow } from './useNow'

/* Everything that depends on the current date is worked out in the browser: the
   pages are built once and read for months. */

type Plan = { hours: [string, string] | null; holiday: boolean }

/** Temporary hours win over the usual ones; legal holidays without published hours count as closed. */
const planFor = (ymd: string, usual: [string, string], periods: Period[]): Plan => {
  const p = periods.find((x) => x.from <= ymd && ymd <= x.to)
  if (p) return { hours: p.hours, holiday: false }
  if (isHoliday(ymd)) return { hours: null, holiday: true }
  return { hours: weekday(ymd) < 5 ? usual : null, holiday: false }
}

const mins = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))

/** Today's hours on the red bookmark. */
export const TodayBookmark: React.FC<{ usual: [string, string]; periods: Period[] }> = ({
  usual,
  periods,
}) => {
  const now = useNow()
  if (!now)
    return (
      <p className="bookmark">
        <span>Luni–vineri</span>
        <strong>
          {usual[0]}–{usual[1]}
        </strong>
        <span>secțiile de împrumut</span>
      </p>
    )
  const today = planFor(now.ymd, usual, periods)
  const next = () => {
    for (let i = 1; i <= 14; i++) {
      const ymd = addDays(now.ymd, i)
      const { hours } = planFor(ymd, usual, periods)
      if (hours)
        return i === 1
          ? `Deschis mâine de la ${hours[0]}`
          : `Deschis ${DAYS[weekday(ymd)]}, ${dayNumber(ymd)} ${monthName(ymd)}, de la ${hours[0]}`
    }
    return ''
  }
  const line = !today.hours
    ? next()
    : now.minutes < mins(today.hours[0])
      ? `Se deschide la ${today.hours[0]}`
      : now.minutes < mins(today.hours[1])
        ? 'Deschis acum'
        : `Închis acum. ${next()}`
  return (
    <p className="bookmark">
      <span>
        Azi, {DAYS[weekday(now.ymd)]}, {dayNumber(now.ymd)} {monthName(now.ymd)}
      </span>
      <strong>
        {today.hours ? `${today.hours[0]}–${today.hours[1]}` : today.holiday ? 'Sărbătoare' : 'Închis'}
      </strong>
      <span>
        {today.holiday && 'Program neanunțat. '}
        {line}
      </span>
    </p>
  )
}

/** Shows its content until the end of `last`, then removes it. */
export const Until: React.FC<{ last: string; children: React.ReactNode }> = ({ last, children }) => {
  const now = useNow()
  return now && now.ymd > last ? null : <>{children}</>
}

export const EventStatus: React.FC<{ start: string; end?: string }> = ({ start, end }) => {
  const now = useNow()?.ymd
  if (!now) return null
  const [state, label] =
    now < start
      ? ['next', 'Urmează']
      : now <= (end ?? start)
        ? ['next', end ? 'În desfășurare' : 'Astăzi']
        : ['past', 'Încheiat']
  return <span className={`status status-${state}`}>{label}</span>
}

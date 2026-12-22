'use client'
import React from 'react'
import type { Session } from './content'
import { DAYS, formatDate, weekday } from './dates'
import { useNow } from './useNow'

const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1)
const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))

/** "Urmează" or "Încheiat", worked out in the browser so a static page does not go stale. */
export function Status({ sessions }: { sessions: Session[] }) {
  const now = useNow()
  if (!now) return null
  const left = sessions.some(
    (s) => s.date > now.ymd || (s.date === now.ymd && minutes(s.time) >= now.minutes),
  )
  return <span className="status" data-over={!left || undefined}>{left ? 'Urmează' : 'Încheiat'}</span>
}

/** One line per day, with its hours. */
export function DateList({ sessions }: { sessions: Session[] }) {
  const days = [...new Set(sessions.map((s) => s.date))]
  return (
    <ul className="dates">
      {days.map((d) => (
        <li key={d}>
          <strong>{`${capital(DAYS[weekday(d)]!)}, ${formatDate(d)}`}</strong>
          {`, ora ${sessions.filter((s) => s.date === d).map((s) => s.time).join(' și ')}`}
        </li>
      ))}
    </ul>
  )
}

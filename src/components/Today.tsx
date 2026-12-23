'use client'
import { useState } from 'react'

import { days, type DayKey } from '@content/timetable'
import { isHoliday } from '@/site/dates'
import { dayKey, todayText } from '@/site/today'
import { useNow } from '@/site/useNow'
import { DayTable, Source } from './DayTable'

/** The timetable of one kind of day; today's is chosen first. */
export function Today() {
  const now = useNow()
  const [picked, setPicked] = useState<DayKey | null>(null)
  const today = now && dayKey(now.ymd)
  const shown = picked ?? today ?? 'lv'
  const day = days.find((d) => d.key === shown)!
  return (
    <>
      <div className="days" role="group" aria-label="Alegeți ziua">
        {days.map((d) => (
          <button key={d.key} type="button" aria-pressed={d.key === shown} onClick={() => setPicked(d.key)}>
            {d.label}{d.key === today && <small> azi</small>}
          </button>
        ))}
      </div>
      <p className="today" aria-live="polite">
        {now && shown === today ? (
          <>
            {todayText(now)}: <strong>programul de {day.label.toLowerCase()}</strong>.{' '}
            {isHoliday(now.ymd) ? 'Este sărbătoare legală: sunați la dispecerat înainte de drum.' : 'La fiecare linie este marcată următoarea oră din program. Fără marcaj, orele de azi au trecut.'}
          </>
        ) : <><strong>Programul de {day.label.toLowerCase()}</strong></>}
      </p>
      <DayTable day={day} now={now && shown === today && !isHoliday(now.ymd) ? now.minutes : null} />
      <Source day={day} />
    </>
  )
}

/** "azi" beside the heading of the timetable that applies today. */
export function TodayTag({ day }: { day: DayKey }) {
  const now = useNow()
  if (!now || dayKey(now.ymd) !== day) return null
  return <span className="tag">{isHoliday(now.ymd) ? 'azi, sărbătoare legală: sunați înainte' : 'azi'}</span>
}

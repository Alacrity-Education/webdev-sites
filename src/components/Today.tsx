'use client'
import { useState } from 'react'

import { days, type DayKey } from '@content/timetable'
import { isHoliday } from '@/site/dates'
import { dayKey } from '@/site/today'
import { useNow } from '@/site/useNow'
import { DayTable } from './DayTable'

/** The timetable of one kind of day. The one for the current day in Romania is chosen first. */
export function Today() {
  const now = useNow()
  const [picked, setPicked] = useState<DayKey | null>(null)
  const shown = picked ?? (now ? dayKey(now.ymd) : 'lv')
  const day = days.find((d) => d.key === shown)!
  return (
    <>
      <div className="days" role="group" aria-label="Alegeți ziua">
        {days.map((d) => (
          <button key={d.key} type="button" aria-pressed={d.key === shown} onClick={() => setPicked(d.key)}>{d.label}</button>
        ))}
      </div>
      {now && isHoliday(now.ymd) && <p className="today">Azi este sărbătoare legală: sunați la dispecerat înainte de drum.</p>}
      <DayTable day={day} />
    </>
  )
}

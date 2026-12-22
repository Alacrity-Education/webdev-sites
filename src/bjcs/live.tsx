'use client'

import React from 'react'

import { DAYS, dayNumber, hoursOn, isHoliday, monthName, weekday, type Now } from './dates'
import { clock, periodText, span, weekLines } from './hours'
import type { SectionHours } from './types'
import { useNow } from './useNow'

/* The pages are built once and read for months, so everything that depends on
   today's date is worked out here, in the browser, in Romanian time. */

export const EventStatus: React.FC<{ start: string; end?: string }> = ({ start, end }) => {
  const now = useNow()
  if (!now) return null
  const [state, label] =
    now.ymd < start
      ? ['next', 'Urmează']
      : now.ymd <= (end ?? start)
        ? ['now', end ? 'În desfășurare' : 'Astăzi']
        : ['past', 'Încheiat']
  return <span className={`status status-${state}`}>{label}</span>
}

/** Announced changes to the hours; each line disappears once it is over. */
export const Notices: React.FC<{ periods: SectionHours['periods'] }> = ({ periods }) => {
  const now = useNow()
  const left = periods.filter((p) => !now || p.to >= now.ymd)
  return left.length ? (
    <ul className="notices">
      {left.map((p) => (
        <li key={p.from}>{periodText(p)}</li>
      ))}
    </ul>
  ) : null
}

const minutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3))

const todayFor = (now: Now, hours: SectionHours): { text: string; note?: string; open?: boolean } => {
  const special = hours.periods.find((p) => p.from <= now.ymd && now.ymd <= p.to)
  // The library announces each public-holiday closure separately, so without an
  // announcement the usual hours are not promised on such a day.
  if (!special && isHoliday(now.ymd)) return { text: 'Sărbătoare legală', note: 'program neanunțat' }
  const today = hoursOn(now.ymd, { week: hours.week, special: { periods: hours.periods } })
  if (!today) return { text: 'Închis', note: special ? `până pe ${dayNumber(special.to)} ${monthName(special.to)}` : undefined }
  const open = now.minutes >= minutes(today[0]) && now.minutes < minutes(today[1])
  return {
    text: span(today),
    open,
    note: open ? 'deschis acum' : now.minutes < minutes(today[0]) ? `se deschide la ${clock(today[0])}` : `s-a închis la ${clock(today[1])}`,
  }
}

type Row = { slug: string; name: string; hours: SectionHours }

/** Every section with today's hours. Before the browser knows the date: the usual week. */
export const Today: React.FC<{ rows: Row[] }> = ({ rows }) => {
  const now = useNow()
  return (
    <>
      <p className="today-date">
        {now
          ? `${DAYS[weekday(now.ymd)]}, ${dayNumber(now.ymd)} ${monthName(now.ymd)}`
          : 'programul obișnuit'}
      </p>
      <ul className="today-list">
        {rows.map((r) => {
          const t = now
            ? todayFor(now, r.hours)
            : { text: weekLines(r.hours.week).map((l) => `${l.days} ${l.hours}`).join('; ') }
          return (
            <li key={r.slug}>
              <span>
                <a href={`/contact#${r.slug}`}>{r.name}</a>{' '}
                {r.hours.note && <mark className="placeholder tag">de confirmat</mark>}
              </span>
              <span className={now ? 'today-hours' : ''}>
                <strong>{t.text}</strong>
                {t.note && <span className={t.open ? 'open' : ''}>{t.note}</span>}
              </span>
            </li>
          )
        })}
      </ul>
    </>
  )
}

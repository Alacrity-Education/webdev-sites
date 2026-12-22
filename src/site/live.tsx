'use client'

import React from 'react'

import { DAYS, dayNumber, formatDate, isHoliday, monthName, weekday, type Now } from './dates'
import { clock, isCleaningDay, nextCleaningDay, span, weekLines } from './hours'
import type { Place } from './types'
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

const minutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3))

/** Days for which the library has published no holiday hours. The usual hours are then
 *  shown as such, without "deschis acum". Remove once the hours are known. */
const UNCONFIRMED = [{ from: '2026-12-24', to: '2027-01-07' }]

export type Row = Pick<Place, 'slug' | 'name' | 'about' | 'week' | 'closed'>

const todayFor = (now: Now, p: Pick<Place, 'week' | 'closed'>): { text: string; note?: string; open?: boolean } => {
  if (p.closed) return { text: 'Închis publicului', note: p.closed }
  const today = p.week[weekday(now.ymd)]
  if (!today) return { text: 'Închis azi' }
  if (isHoliday(now.ymd)) return { text: 'Sărbătoare legală', note: 'program neanunțat, sunați înainte' }
  if (isCleaningDay(now.ymd)) return { text: 'Închis azi', note: 'zi sanitară' }
  if (UNCONFIRMED.some((u) => u.from <= now.ymd && now.ymd <= u.to))
    return { text: span(today), note: 'program obișnuit, sunați înainte' }
  const open = now.minutes >= minutes(today[0]) && now.minutes < minutes(today[1])
  return {
    text: span(today),
    open,
    note: open
      ? 'deschis acum'
      : now.minutes < minutes(today[0])
        ? `deschide la ${clock(today[0])}`
        : `s-a închis la ${clock(today[1])}`,
  }
}

/** Every address with today's hours. Before the browser knows the date: the usual week. */
export const Today: React.FC<{ rows: Row[] }> = ({ rows }) => {
  const now = useNow()
  return (
    <>
      <p className="today-date">
        {now ? `${DAYS[weekday(now.ymd)]}, ${dayNumber(now.ymd)} ${monthName(now.ymd)}` : 'Programul obișnuit'}
      </p>
      <ul className="today-list">
        {rows.map((r) => {
          const t = now && todayFor(now, r)
          return (
            <li key={r.slug}>
              <div>
                <a href={`/contact#${r.slug}`}>{r.name}</a>
                <span>{r.about}</span>
              </div>
              {t ? (
                <p>
                  <strong>{t.text}</strong>
                  {t.note && <span className={t.open ? 'open' : ''}>{t.note}</span>}
                </p>
              ) : r.closed ? (
                <p>
                  <strong>Închis publicului</strong>
                  <span>{r.closed}</span>
                </p>
              ) : (
                <p>
                  {weekLines(r.week).map((l) => (
                    <span key={l.days}>
                      {l.days} {l.hours}
                    </span>
                  ))}
                </p>
              )}
            </li>
          )
        })}
      </ul>
    </>
  )
}

/** Today's state next to one address's week. */
export const OpenNow: React.FC<{ place: Pick<Place, 'week' | 'closed'> }> = ({ place }) => {
  const now = useNow()
  if (!now || place.closed) return null
  const t = todayFor(now, place)
  return (
    <p className={t.open ? 'open' : 'small'}>
      Azi: {t.text}
      {t.note && `, ${t.note}`}
    </p>
  )
}

/** The next monthly closing day, worked out from the library's rule. */
export const NextCleaning: React.FC = () => {
  const now = useNow()
  if (!now) return null
  const day = nextCleaningDay(now.ymd)
  return (
    <p>
      {'Următoarea zi sanitară, după această regulă: '}
      <strong>
        {DAYS[weekday(day)]}, {formatDate(day)}
      </strong>
      .
    </p>
  )
}

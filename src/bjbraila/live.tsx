'use client'

import React, { useId, useMemo, useState } from 'react'

import { DAYS, dayNumber, isHoliday, monthName, weekday, type DayHours, type Now } from './dates'
import { clock, span, weekLines } from './hours'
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

/** Weeks for which the library has announced no hours yet. Then the usual hours are
 *  shown as such, without "deschis acum". Remove once the holiday hours are known. */
const UNCONFIRMED = [{ from: '2026-12-21', to: '2027-01-06' }]

const todayFor = (now: Now, week: DayHours[]): { text: string; note?: string; open?: boolean } => {
  // The library closes on public holidays and says so week by week, so the
  // usual hours are not promised on such a day.
  if (isHoliday(now.ymd)) return { text: 'Sărbătoare legală', note: 'program neconfirmat' }
  const today = week[weekday(now.ymd)]
  if (!today) return { text: 'Fără program anunțat azi' }
  if (UNCONFIRMED.some((p) => p.from <= now.ymd && now.ymd <= p.to))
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

type Row = { slug: string; name: string; about: string; week: DayHours[] }

/** Every address with today's hours. Before the browser knows the date: the usual week. */
export const Today: React.FC<{ rows: Row[] }> = ({ rows }) => {
  const now = useNow()
  return (
    <>
      <p className="today-date">
        {now
          ? `${DAYS[weekday(now.ymd)]}, ${dayNumber(now.ymd)} ${monthName(now.ymd)}`
          : 'Programul obișnuit'}
      </p>
      <ul className="today-list">
        {rows.map((r) => {
          const t = now && todayFor(now, r.week)
          return (
            <li key={r.slug}>
              <div>
                <a href={`/locatii-si-servicii#${r.slug}`}>{r.name}</a>
                <span>{r.about}</span>
              </div>
              {t ? (
                <p>
                  <strong>{t.text}</strong>
                  {t.note && <span className={t.open ? 'open' : ''}>{t.note}</span>}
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

/** "Deschis acum" next to one address's week. */
export const OpenNow: React.FC<{ week: DayHours[] }> = ({ week }) => {
  const now = useNow()
  if (!now) return null
  const t = todayFor(now, week)
  return (
    <p className={t.open ? 'open' : 'small'}>
      Azi: {t.text}
      {t.note && `, ${t.note}`}
    </p>
  )
}

const plain = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

type Shelf = { title: string; items: string[][] }

/** A long bibliography with a filter. Each entry is its description, then any
 *  further lines (volumes, chapters, shelf marks). */
export const BookList: React.FC<{ groups: Shelf[]; label: string }> = ({ groups, label }) => {
  const [query, setQuery] = useState('')
  const id = useId()
  const index = useMemo(
    () => groups.map((g) => g.items.map((lines) => plain(lines.join(' ')))),
    [groups],
  )
  const words = plain(query).split(/\s+/).filter(Boolean)
  const shown = groups
    .map((g, i) => ({
      title: g.title,
      items: g.items.filter((_, j) => words.every((w) => index[i]![j]!.includes(w))),
    }))
    .filter((g) => g.items.length)
  const count = shown.reduce((n, g) => n + g.items.length, 0)
  return (
    <div className="booklist">
      <div className="filter">
        <label htmlFor={id}>{label}</label>
        <input
          autoComplete="off"
          id={id}
          onChange={(e) => setQuery(e.target.value)}
          type="search"
          value={query}
        />
        <p aria-live="polite">
          {count === 0 ? 'Niciun titlu nu se potrivește.' : count === 1 ? '1 titlu' : `${count} ${count % 100 === 0 || count % 100 > 19 ? 'de titluri' : 'titluri'}`}
        </p>
      </div>
      {shown.map((g) => (
        <section key={g.title}>
          <h2>{g.title}</h2>
          <ul>
            {g.items.map(([first, ...rest]) => (
              <li key={first! + rest.join()}>
                {first}
                {rest.map((l, i) => (
                  <span key={i}>{l}</span>
                ))}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

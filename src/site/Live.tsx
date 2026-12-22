'use client'
import React, { useId, useMemo, useState } from 'react'
import { DAYS, formatRange, monthName, openStatus, weekday } from './dates'
import type { AgendaItem, NewsItem, Site } from './types'
import { keep } from './ui'
import { useNow } from './useNow'

/** "Open" or "ended", decided in the visitor's browser. Empty until then. */
export const Status: React.FC<Pick<NewsItem, 'until' | 'open' | 'ended'>> = ({ until, open, ended }) => {
  const now = useNow()
  const [day, time = '24:00'] = until.split('T') as [string, string?]
  const [h, m] = time.split(':').map(Number) as [number, number]
  if (!now) return <span className="status">{' '}</span>
  const over = now.ymd > day || (now.ymd === day && now.minutes >= h * 60 + m)
  return <span className={`status${over ? '' : ' is-open'}`}>{over ? ended : open}</span>
}

/** Opening hours; days with the same hours are grouped. */
export const OpeningHours: React.FC<{ week: Site['week'] }> = ({ week }) => {
  const now = useNow()
  const status = now && openStatus(now, { week, special: { periods: [] } })
  const rows: { from: number; to: number; hours: string }[] = []
  week.forEach((h, i) => {
    if (!h) return
    const hours = h.join('–')
    const last = rows.at(-1)
    if (last && last.hours === hours && last.to === i - 1) last.to = i
    else rows.push({ from: i, to: i, hours })
  })
  const today = now && weekday(now.ymd)
  return (
    <div className="hours">
      <dl>
        {rows.map((r) => (
          <div key={r.from} data-today={(today !== null && today >= r.from && today <= r.to) || undefined}>
            <dt>{r.from === r.to ? DAYS[r.from] : `${DAYS[r.from]}–${DAYS[r.to]}`}</dt>
            <dd>{r.hours}</dd>
          </div>
        ))}
      </dl>
      <p className="hours-now" aria-live="polite">
        {status ? (
          <>
            <strong>{status.label}</strong>
            {status.detail && `, ${status.detail}`}
          </>
        ) : (
          ' '
        )}
      </p>
    </div>
  )
}

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
const plural = (n: number) => (n === 0 ? 'Niciun eveniment' : n === 1 ? '1 eveniment' : n % 100 > 0 && n % 100 < 20 ? `${n} evenimente` : `${n} de evenimente`)

export const AgendaRow: React.FC<{ e: AgendaItem; level?: 'h3' | 'h4' }> = ({ e, level: H = 'h3' }) => (
  <li className="event">
    <time dateTime={e.start}>{keep(formatRange(e.start, e.end))}</time>
    <div>
      <H>{keep(e.title)}</H>
      {e.note && <p>{keep(e.note)}</p>}
    </div>
    {e.place && <p className="place">{keep(e.place)}</p>}
  </li>
)

/** The county agenda by month, with a filter that ignores case and diacritics. */
export const AgendaList: React.FC<{ items: AgendaItem[]; year: number }> = ({ items, year }) => {
  const [query, setQuery] = useState('')
  const id = useId()
  const months = useMemo(() => {
    const words = plain(query).split(/\s+/).filter(Boolean)
    const hits = items.filter((e) => {
      const text = plain([e.title, e.note, e.place, formatRange(e.start, e.end)].join(' '))
      return words.every((w) => text.includes(w))
    })
    return group(hits)
  }, [items, query])
  const total = months.reduce((n, [, l]) => n + l.length, 0)
  return (
    <>
      <div className="agenda-tools">
        <form role="search" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor={id}>Caută în agenda {year}</label>
          <input
            id={id}
            type="search"
            value={query}
            placeholder="de exemplu: Tismana, lăutari, colinde"
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>
        <p role="status">{plural(total)}</p>
      </div>
      <nav className="months" aria-label="Lunile agendei">
        <ul>
          {months.map(([m]) => (
            <li key={m}>
              <a href={`#luna-${m.slice(5)}`}>{monthName(`${m}-01`)}</a>
            </li>
          ))}
        </ul>
      </nav>
      {total === 0 && <p className="intro">Niciun eveniment nu se potrivește. Încercați alt cuvânt sau o localitate.</p>}
      {months.map(([m, list]) => (
        <section key={m} className="month" id={`luna-${m.slice(5)}`}>
          <h3>
            {monthName(`${m}-01`)} {m.slice(0, 4)}
          </h3>
          <ol className="events">
            {list.map((e) => (
              <AgendaRow key={e.start + e.title} e={e} level="h4" />
            ))}
          </ol>
        </section>
      ))}
    </>
  )
}
const group = (l: AgendaItem[]) => {
  const m = new Map<string, AgendaItem[]>()
  l.forEach((e) => m.set(e.start.slice(0, 7), [...(m.get(e.start.slice(0, 7)) ?? []), e]))
  return [...m]
}

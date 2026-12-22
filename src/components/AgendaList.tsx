'use client'

import Link from 'next/link'

import { dayNumber, formatRange, monthName } from '@/lib/dates'
import type { AgendaItem } from '@/lib/types'
import { useNow } from './useNow'

/** `on` marks something already running, where the day that matters is the last one. */
const Item = ({ e, on }: { e: AgendaItem; on?: boolean }) => {
  const day = on && e.end ? e.end : e.start
  return (
    <li className="event">
      <p className="date" aria-hidden="true">
        {on && e.end && <span className="until">{e.months ? 'până în' : 'până pe'}</span>}
        {e.months ? <b className="word">{monthName(day).slice(0, 3)}</b> : <b>{dayNumber(day)}</b>}
        <span>{e.months ? day.slice(0, 4) : monthName(day).slice(0, 3)}</span>
      </p>
      <div>
        <p className="meta">
          {e.kind} · <span className="when">{e.months ?? formatRange(e.start, e.end)}{e.time ? `, ora ${e.time}` : ''}</span>
        </p>
        <h4>{e.href ? <Link href={e.href}>{e.title}</Link> : e.title}</h4>
        <p>{e.text}</p>
        {e.place && <p className="place">{e.place}</p>}
      </div>
    </li>
  )
}

/** Sorts events against today's date in the visitor's browser, so an old build never shows past events as current. */
export const AgendaList = ({ items, today, show }: { items: AgendaItem[]; today: string; show: 'upcoming' | 'all' }) => {
  const ymd = useNow()?.ymd ?? today
  const end = (e: AgendaItem) => e.end ?? e.start
  const on = items.filter((e) => e.start <= ymd && end(e) >= ymd).sort((a, b) => end(a).localeCompare(end(b)))
  const next = items.filter((e) => e.start > ymd).sort((a, b) => a.start.localeCompare(b.start))
  const past = items.filter((e) => end(e) < ymd).sort((a, b) => b.start.localeCompare(a.start))
  const months = [...new Set(past.map((e) => e.start.slice(0, 7)))]
  const empty = !on.length && !next.length

  return (
    <div className="agenda">
      {empty && (
        <p>Niciun eveniment anunțat în acest moment. Noile activități apar pe <a href="https://bjteleorman.ro">bjteleorman.ro</a>.</p>
      )}
      {on.length > 0 && (
        <section aria-label="În desfășurare">
          <h3 className="agenda-label">În desfășurare</h3>
          <ul className="events">{on.map((e) => <Item key={e.title + e.start} e={e} on />)}</ul>
        </section>
      )}
      {next.length > 0 && (
        <section aria-label="Urmează">
          <h3 className="agenda-label">Urmează</h3>
          <ul className="events">{next.map((e) => <Item key={e.title + e.start} e={e} />)}</ul>
        </section>
      )}
      {show === 'all' && past.length > 0 && (
        <section aria-label="Evenimente trecute" className="past" id="arhiva">
          <h3 className="agenda-label">Evenimente trecute</h3>
          {months.map((m) => (
            <details key={m} open={m === months[0]}>
              <summary>{monthName(m + '-01')} {m.slice(0, 4)}</summary>
              <ul className="events">
                {past.filter((e) => e.start.startsWith(m)).map((e) => <Item key={e.title + e.start} e={e} />)}
              </ul>
            </details>
          ))}
        </section>
      )}
    </div>
  )
}

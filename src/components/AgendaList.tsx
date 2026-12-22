'use client'

import Link from 'next/link'

import { formatRange, monthName } from '@/lib/dates'
import type { AgendaItem } from '@/lib/types'
import { useNow } from './useNow'

const when = (e: AgendaItem) => `${e.months ?? formatRange(e.start, e.end)}${e.time ? `, ora ${e.time}` : ''}`

const Item = ({ e }: { e: AgendaItem }) => (
  <li>
    <p className="when">{when(e)}</p>
    <h3>{e.href ? <Link href={e.href}>{e.title}</Link> : e.title}</h3>
    <p>{e.text}</p>
    <p className="meta">{e.kind}{e.place ? ` · ${e.place}` : ''}</p>
  </li>
)

/** Sorts events against today's date in the visitor's browser, so an old build never shows past events as current. */
export const AgendaList = ({ items, today, show }: { items: AgendaItem[]; today: string; show: 'upcoming' | 'all' }) => {
  const ymd = useNow()?.ymd ?? today
  const end = (e: AgendaItem) => e.end ?? e.start
  const on = items.filter((e) => e.start <= ymd && end(e) >= ymd).sort((a, b) => end(a).localeCompare(end(b)))
  const next = items.filter((e) => e.start > ymd).sort((a, b) => a.start.localeCompare(b.start))
  const past = items.filter((e) => end(e) < ymd).sort((a, b) => b.start.localeCompare(a.start))
  const months = [...new Set(past.map((e) => e.start.slice(0, 7)))]
  const current = [...on, ...next]

  return (
    <div className="agenda">
      {current.length > 0 ? (
        <ul className="cards">{current.map((e) => <Item key={e.title + e.start} e={e} />)}</ul>
      ) : (
        <p className="intro">Niciun eveniment anunțat în acest moment. Noile activități apar pe <a href="https://bjteleorman.ro">bjteleorman.ro</a>.</p>
      )}
      {show === 'all' && past.length > 0 && (
        <section className="past" id="arhiva" aria-labelledby="titlu-arhiva">
          <h2 id="titlu-arhiva">Evenimente trecute</h2>
          {months.map((m) => (
            <details key={m} open={m === months[0]}>
              <summary>{monthName(m + '-01')} {m.slice(0, 4)}</summary>
              <ul className="rows">
                {past.filter((e) => e.start.startsWith(m)).map((e) => <Item key={e.title + e.start} e={e} />)}
              </ul>
            </details>
          ))}
        </section>
      )}
    </div>
  )
}

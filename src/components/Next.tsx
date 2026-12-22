'use client'
import type { Now } from '@/site/dates'
import { TICKETS } from '@/site/links'
import type { Row } from '@/site/show'
import { boxOffice, isPast, longDay } from '@/site/time'

import { PerformanceRow } from './Programme'
import { useNow } from './useNow'

/** The next performance, in the first screen of the home page. */
export function NextShow({ rows, built }: { rows: Row[]; built: Now }) {
  const now = useNow(built)
  const next = rows.find((r) => !isPast(r, now))
  if (!next) return <p className="next"><a className="btn" href="/program">Programul complet</a></p>
  return (
    <div className="next">
      <p className="next-label">Următorul spectacol</p>
      <h2><a href={`/spectacole/${next.show}`}>{next.card.title}</a></h2>
      <p>
        {longDay(next.date)}, ora {next.time}<br />
        {[next.hall, next.card.age, next.card.duration].filter(Boolean).join(', ')}
      </p>
      <p className="actions">
        <a className="btn" href={TICKETS} rel="noopener">Cumpărați bilete<span className="sr"> pe bilet.ro</span></a>
        <a className="btn btn-line" href="/program">Tot programul</a>
      </p>
    </div>
  )
}

/** The performances after the next one. */
export function Upcoming({ rows, built, skip = 0, count }: { rows: Row[]; built: Now; skip?: number; count: number }) {
  const now = useNow(built)
  const list = rows.filter((r) => !isPast(r, now)).slice(skip, skip + count)
  if (!list.length) return <p className="note">Nu sunt publicate alte reprezentații.</p>
  return <ul className="perfs">{list.map((r) => <PerformanceRow key={r.date + r.time + r.show} row={r} />)}</ul>
}

/** The dates of one show, on its own page. */
export function ShowDates({ dates, built }: { dates: { date: string; time: string; hall: string; price: string | null }[]; built: Now }) {
  const now = useNow(built)
  const list = dates.filter((d) => !isPast(d, now))
  if (!list.length)
    return <p>Nicio dată publicată acum. <a href="/program">Programul complet</a></p>
  return (
    <>
      <ul className="dates">
        {list.map((d) => (
          <li key={d.date + d.time}>
            <b>{longDay(d.date)}, ora {d.time}</b>
            <span>{[d.hall, d.price].filter(Boolean).join(', ')}</span>
          </li>
        ))}
      </ul>
      <p><a className="btn" href={TICKETS} rel="noopener">Cumpărați bilete<span className="sr"> pe bilet.ro</span></a></p>
    </>
  )
}

export function BoxOffice({ built }: { built: Now }) {
  const s = boxOffice(useNow(built))
  return <p className="status" data-open={s.open === null ? 'unsure' : s.open}>{s.text}</p>
}

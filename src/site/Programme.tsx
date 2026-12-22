'use client'
import React, { useEffect, useState } from 'react'
import type { Kind, Performance, Session } from './content'
import { DAYS, dayNumber, formatDate, monthName, weekday, type Now } from './dates'
import { ageLabel, HALL, KIND } from './labels'
import { Pic } from './Pic'
import { useNow } from './useNow'

const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1)
const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))
/** Worked out in the browser, so a static page does not announce past performances. */
const ahead = (s: Session, now: Now | null) =>
  !now || s.date > now.ymd || (s.date === now.ymd && minutes(s.time) > now.minutes)
const longDay = (d: string) => `${capital(DAYS[weekday(d)]!)}, ${dayNumber(d)} ${monthName(d)}`

const Buy = ({ p, className = 'btn' }: { p: Performance; className?: string }) => (
  <a className={className} href={p.ticket ?? '/bilete'} rel="noopener">
    Bilete<span className="sr"> la „{p.title}”, {longDay(p.date)}</span>
    {p.ticket && <span aria-hidden="true">{'\u00a0↗'}</span>}
  </a>
)
const Empty = () => (
  <p>
    Programul publicat pe acest site s-{'\u2060'}a încheiat. Datele noi sunt pe{' '}
    <a href="https://www.teatruldavila.ro">site-{'\u2060'}ul oficial</a>.
  </p>
)

/** The next performance, for the first screen. */
export function NextUp({ items }: { items: Performance[] }) {
  const now = useNow()
  const p = items.find((i) => ahead(i, now))
  if (!p) return null
  return (
    <div className="next">
      <h2>Următorul spectacol</h2>
      <p className="next-title">
        <a href={`/repertoriu/${p.slug}`}>{p.title}</a>
      </p>
      <p>
        {longDay(p.date)}, ora {p.time}
        <br />
        {HALL[p.hall]}, {p.price}
      </p>
      <Buy p={p} className="btn light" />
    </div>
  )
}

/** The next few performances as picture cards. */
export function Soon({ items, max }: { items: Performance[]; max: number }) {
  const now = useNow()
  const list = items.filter((i) => ahead(i, now)).slice(0, max)
  if (!list.length) return <Empty />
  return (
    <ul className="soon">
      {list.map((p) => (
        <li key={p.date + p.time + p.slug}>
          {p.photo && <Pic photo={p.photo} sizes="(min-width: 1024px) 380px, 90vw" alt="" />}
          <p className="when">
            {longDay(p.date)}, ora {p.time}
          </p>
          <h3>
            <a href={`/repertoriu/${p.slug}`}>{p.title}</a>
          </h3>
          <p className="soft">
            {HALL[p.hall]} · {p.price}
          </p>
        </li>
      ))}
    </ul>
  )
}

type Pick = 'toate' | Kind
const PICKS: Pick[] = ['toate', 'teatru', 'revista', 'copii']
/** The choice is kept in the address (#copii), so links can open it. */
export const usePick = () => {
  const [pick, setPick] = useState<Pick>('toate')
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1) as Pick
      setPick(PICKS.includes(h) ? h : 'toate')
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])
  return pick
}
export const Chips = ({ pick }: { pick: Pick }) => (
  <nav className="chips" aria-label="Alege genul">
    <ul>
      {PICKS.map((k) => (
        <li key={k}>
          <a id={k} href={`#${k}`} aria-current={k === pick ? 'true' : undefined}>
            {k === 'toate' ? 'Toate' : KIND[k]}
          </a>
        </li>
      ))}
    </ul>
  </nav>
)

/** The whole programme, month by month. */
export function Programme({ items }: { items: Performance[] }) {
  const now = useNow()
  const pick = usePick()
  const list = items.filter((i) => ahead(i, now) && (pick === 'toate' || i.kind === pick))
  const months = [...new Set(list.map((i) => i.date.slice(0, 7)))]
  return (
    <>
      <Chips pick={pick} />
      <div aria-live="polite">
        {!list.length && (pick === 'toate' ? <Empty /> : <p>Nicio dată anunțată deocamdată la acest gen.</p>)}
        {months.map((m) => (
          <section key={m} className="month">
            <h2>
              {capital(monthName(m + '-01'))} {m.slice(0, 4)}
            </h2>
            <ol className="rows">
              {list
                .filter((i) => i.date.startsWith(m))
                .map((p) => (
                  <li key={p.date + p.time + p.slug}>
                    <p className="day">
                      <strong>{dayNumber(p.date)}</strong>
                      <span>
                        {DAYS[weekday(p.date)]}
                        <br />
                        {p.time}
                      </span>
                    </p>
                    <div className="what">
                      <h3>
                        <a href={`/repertoriu/${p.slug}`}>{p.title}</a>
                      </h3>
                      {p.by && <p>{p.by}</p>}
                      <p className="soft">
                        {[HALL[p.hall], p.duration, ageLabel(p.age)].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                    <p className="price">{p.price}</p>
                    <Buy p={p} className="btn ghost" />
                  </li>
                ))}
            </ol>
          </section>
        ))}
      </div>
    </>
  )
}

/** Dates on a show's own page. */
export function ShowDates({ items }: { items: Performance[] }) {
  const now = useNow()
  const list = items.filter((i) => ahead(i, now))
  if (!list.length)
    return (
      <p className="dates-none">
        Nicio dată anunțată. Programul publicat este pe pagina <a href="/program">Program</a>.
      </p>
    )
  return (
    <ul className="dates">
      {list.map((p) => (
        <li key={p.date + p.time}>
          <span>
            <strong>
              {capital(DAYS[weekday(p.date)]!)}, {formatDate(p.date)}, ora {p.time}
            </strong>
            <br />
            {HALL[p.hall]}, {p.price}
          </span>
          <Buy p={p} />
        </li>
      ))}
    </ul>
  )
}

/** "9 ianuarie", under a poster. */
export function NextDate({ sessions }: { sessions?: Session[] }) {
  const now = useNow()
  const s = sessions?.find((i) => ahead(i, now))
  return s ? (
    <p className="when">
      {dayNumber(s.date)} {monthName(s.date)}, ora {s.time}
    </p>
  ) : null
}

/** Whether a festival edition is still to come, running or over. */
export function Edition({ from, to }: { from: string; to: string }) {
  const now = useNow()
  if (!now) return null
  const over = now.ymd > to
  return (
    <span className="status" data-over={over || undefined}>
      {over ? 'Ediție încheiată' : now.ymd < from ? 'Urmează' : 'În desfășurare'}
    </span>
  )
}

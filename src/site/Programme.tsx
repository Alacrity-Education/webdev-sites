'use client'
import React from 'react'
import type { Kind, Performance, Session } from './content'
import { DAYS, dayNumber, formatDate, monthName, weekday, type Now } from './dates'
import { READ, READ_YMD } from './nav'
import { useNow } from './useNow'

export const KIND: Record<Kind | 'eveniment', string> = {
  adulti: 'Adulți și tineri',
  copii: 'Pentru copii',
  eveniment: 'Eveniment',
}
const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1)
const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))
/** Until the browser says what time it is, the page shows the day the programme was read. */
const useToday = (): Now => useNow() ?? { ymd: READ_YMD, minutes: 0 }
const isPast = (s: Session, now: Now) =>
  s.date < now.ymd || (s.date === now.ymd && minutes(s.until ?? s.time ?? '23:59') <= now.minutes)
const hour = (s: Session) =>
  !s.time ? 'ora nu este publicată' : s.until ? `${s.time}–${s.until}` : `ora ${s.time}`
export const monthId = (ym: string) => `${monthName(`${ym}-01`)}-${ym.slice(0, 4)}`

const Tags = ({ s, past }: { s: Session; past: boolean }) => (
  <p className="tags">
    {s.premiere && <span className="tag">Premieră</span>}
    {s.cancelled && <span className="tag sold">Anulat</span>}
    {s.soldOut && !s.cancelled && <span className="tag sold">Epuizat</span>}
    {past && <span className="tag past">Dată trecută</span>}
    {!past && !s.soldOut && !s.cancelled && (
      <a className="btn" href="/bilete">
        Bilete
      </a>
    )}
  </p>
)

const Rows = ({ items, now }: { items: Performance[]; now: Now }) => (
  <ol className="rows">
    {items.map((p) => {
      const past = isPast(p, now)
      return (
        <li key={p.date + p.time + p.href} data-past={past || undefined}>
          <p className="day">
            <strong>{dayNumber(p.date)}</strong>
            <span>
              {monthName(p.date)}
              <br />
              {DAYS[weekday(p.date)]}
            </span>
          </p>
          <div className="what">
            <h3>
              <a href={p.href}>{p.title}</a>
            </h3>
            <p>
              {capital(hour(p))} · {p.hall ?? 'sala nu este publicată'}
              {p.price && ` · ${p.price}`}
            </p>
            <p className="soft">{[KIND[p.kind], p.by].filter(Boolean).join(' · ')}</p>
            {p.note && <p className="soft">{p.note}</p>}
          </div>
          <Tags s={p} past={past} />
        </li>
      )
    })}
  </ol>
)

const Empty = () => (
  <div className="empty">
    <p>
      <strong>Nicio dată viitoare publicată.</strong> La {READ}, ultima dată anunțată de teatru era 18 decembrie 2026.
      Programul din ianuarie 2027 nu apăruse.
    </p>
    <p>
      Pentru date noi, vezi <a href="https://www.teatrultudorvianu.ro/evenimente-viitoare">site-{'\u2060'}ul oficial</a>{' '}
      sau sună la rezervări, <a href="tel:+40760262906">0760{'\u00a0'}262{'\u00a0'}906</a>.
    </p>
  </div>
)

export function Upcoming({ items }: { items: Performance[] }) {
  const now = useToday()
  const next = items.filter((i) => !i.cancelled && !isPast(i, now))
  return next.length ? <Rows items={next} now={now} /> : <Empty />
}

export function Month({ items }: { items: Performance[] }) {
  return <Rows items={items} now={useToday()} />
}

/** One line for the first screen. */
export function NextLine({ items }: { items: Performance[] }) {
  const now = useToday()
  const p = items.find((i) => !i.cancelled && !isPast(i, now))
  if (p)
    return (
      <p className="next">
        Urmează: <a href={p.href}>{p.title}</a>, {dayNumber(p.date)} {monthName(p.date)}, {hour(p)}
      </p>
    )
  return (
    <p className="next">
      Programul din decembrie s-{'\u2060'}a încheiat. Datele din ianuarie nu erau publicate la {READ}.
    </p>
  )
}

/** Dates on a show's own page. */
export function ShowDates({ items }: { items: Session[] }) {
  const now = useToday()
  if (!items.length) return <p>Nicio dată în programul publicat.</p>
  const none = items.every((i) => i.cancelled || isPast(i, now))
  return (
    <>
      {none && (
        <p>
          Nicio dată viitoare publicată la {READ}. Datele de mai jos au trecut.
        </p>
      )}
      <ul className="dates">
        {items.map((s) => (
          <li key={s.date + s.time} data-past={isPast(s, now) || undefined}>
            <div>
              <strong>
                {capital(DAYS[weekday(s.date)]!)}, {formatDate(s.date)}
              </strong>
              <br />
              {capital(hour(s))} · {s.hall ?? 'sala nu este publicată'}
              {s.note && <p className="soft">{s.note}</p>}
            </div>
            <Tags s={s} past={isPast(s, now)} />
          </li>
        ))}
      </ul>
    </>
  )
}

/** Whether an edition is still to come, running or over. */
export function Edition({ from, to = from }: { from: string; to?: string }) {
  const { ymd } = useToday()
  const over = ymd > to
  return (
    <span className={over ? 'tag past' : 'tag'}>
      {over ? 'Ediție trecută' : ymd < from ? 'Urmează' : 'În desfășurare'}
    </span>
  )
}

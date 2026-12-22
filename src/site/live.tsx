'use client'

import Link from 'next/link'
import React, { useState } from 'react'

import { formatDate, type Hours, isHoliday, openStatus } from '@/utilities/dates'
import { useNow } from '@/utilities/useNow'

/** Public desk hours, as published on the official home page. */
const DESK: Hours = {
  week: [
    ['10:00', '16:00'],
    ['10:00', '16:00'],
    ['10:00', '16:00'],
    ['10:00', '16:00'],
    ['10:00', '13:00'],
    null,
    null,
  ],
  special: { periods: [] },
}

/** Whether the desk is open now. Says nothing before the browser knows the time. */
export const PublicHours: React.FC = () => {
  const now = useNow()
  if (!now) return <p className="open-now">{'\u00a0'}</p>
  if (isHoliday(now.ymd))
    return <p className="open-now">Astăzi este sărbătoare legală. Sunați înainte să veniți.</p>
  const { open, label, detail } = openStatus(now, DESK)
  return (
    <p className="open-now" data-open={open || undefined}>
      <strong>{label}</strong>
      {detail && `, ${detail}`}
    </p>
  )
}

type Ev = { date: string; time?: string; place?: string; title: string; href: string }
const Row: React.FC<{ e: Ev }> = ({ e }) => (
  <li>
    <time dateTime={e.date}>
      {formatDate(e.date)}
      {e.time && `, ora ${e.time}`}
    </time>
    <span>
      <Link href={e.href}>{e.title}</Link>
      {e.place && <span className="place">{e.place}</span>}
    </span>
  </li>
)

/** Sorted into upcoming and past by the visitor's date, in Romanian time. */
export const EventList: React.FC<{ events: Ev[]; checked: string }> = ({ events, checked }) => {
  const now = useNow()
  const today = now?.ymd ?? checked
  const next = events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date))
  const past = events.filter((e) => e.date < today).sort((a, b) => b.date.localeCompare(a.date))
  return (
    <>
      <section className="section">
        <div className="wrap">
          <h2>Urmează</h2>
          {next.length ? (
            <ul className="news-short">
              {next.map((e) => (
                <Row e={e} key={e.href} />
              ))}
            </ul>
          ) : (
            <p>
              Niciun eveniment viitor nu era anunțat la {formatDate(checked)}, când am verificat
              site-ul oficial. Noutățile apar pe pagina de{' '}
              <a href="https://web.facebook.com/ParculNaturalComana/" rel="noopener">
                Facebook a parcului
              </a>
              .
            </p>
          )}
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>Au avut loc</h2>
          <ul className="news-short">
            {past.map((e) => (
              <Row e={e} key={e.href} />
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export const CopyButton: React.FC<{ text: string; label: string }> = ({ text, label }) => {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle')
  return (
    <p>
      <button
        className="btn btn-line"
        onClick={() =>
          navigator.clipboard.writeText(text).then(
            () => setState('done'),
            () => setState('failed'),
          )
        }
        type="button"
      >
        {label}
      </button>{' '}
      <span aria-live="polite" className="copied">
        {state === 'done' && 'Copiat'}
        {state === 'failed' && 'Nu s-a putut copia. Selectați contul de mai sus.'}
      </span>
    </p>
  )
}

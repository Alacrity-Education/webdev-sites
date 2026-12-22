'use client'
import React, { useState } from 'react'
import { DAYS, addDays, dayOn, formatDate, formatRange, weekday } from './dates'
import type { Hours, Now } from './dates'
import type { Notice } from './types'
import { A, Inline, keep } from './ui'
import { useNow } from './useNow'

/** A period that breaks only at the dash. */
const range = (from: string, to: string) => formatRange(from, to).replace(/ /g, '\u00a0').replace('–\u00a0', '– ')
const hour = (t: string) => t.replace(/^0/, '').replace(':00', '')
const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))

/** "marți, miercuri și joi, 9–16" from the usual week. All open days share the same hours. */
export const describe = (h: Hours) => {
  const open = DAYS.filter((_, i) => h.week[i])
  const [from, to] = h.week.find(Boolean)!
  return `${open.slice(0, -1).join(', ')} și ${open.at(-1)}, ${hour(from)}\u2060–\u2060${hour(to)}`
}

const status = (now: Now, h: Hours) => {
  const today = dayOn(now.ymd, h)
  if (today.kind === 'holiday') return 'Azi este sărbătoare legală: sunați înainte de vizită.'
  if (today.hours) {
    const [from, to] = today.hours
    if (now.minutes < minutes(from)) return `Azi, program de la ${hour(from)} la ${hour(to)}.`
    if (now.minutes < minutes(to)) return `Deschis acum, până la ora ${hour(to)}.`
  }
  for (let i = 1; i < 40; i++) {
    const ymd = addDays(now.ymd, i)
    if (dayOn(ymd, h).hours) return `Închis acum. Următoarea zi obișnuită de program: ${DAYS[weekday(ymd)]}, ${formatDate(ymd)}.`
  }
  return 'Închis acum.'
}

/** Shown until the last day of the closure; the server-rendered page always carries it. */
const useClosure = (h: Hours) => {
  const now = useNow()
  const next = h.special.periods.find((p) => !p.hours && (!now || now.ymd <= p.to))
  return { now, next }
}

type Props = { hours: Hours; avizHours: Hours; closure: string; phone: string; phoneHref: string }

/** The red band on the front page. */
export const Band: React.FC<Props> = ({ hours, avizHours, closure, phone, phoneHref }) => {
  const { now, next } = useClosure(hours)
  return (
    <section className="band" aria-label="Program">
      <dl className="wrap">
        <div>
          <dt>Program cu publicul</dt>
          <dd>{describe(hours)}</dd>
          <dd className="small">{now ? status(now, hours) : '\u00a0'}</dd>
        </div>
        <div>
          <dt>Eliberarea avizelor</dt>
          <dd>{describe(avizHours)}</dd>
        </div>
        {next ? (
          <div className="closed">
            <dt>{range(next.from, next.to)}</dt>
            <dd className="small">{closure}</dd>
          </div>
        ) : (
          <div>
            <dt>Telefon</dt>
            <dd>
              <a href={phoneHref}>{phone}</a>
            </dd>
          </div>
        )}
      </dl>
    </section>
  )
}

export const HoursList: React.FC<Omit<Props, 'phone' | 'phoneHref'>> = ({ hours, avizHours, closure }) => {
  const { now, next } = useClosure(hours)
  return (
    <>
      {next && (
        <p className="alert">
          <strong>{range(next.from, next.to)}:</strong> {closure}
        </p>
      )}
      <dl className="facts">
        <div>
          <dt>Program obișnuit cu publicul</dt>
          <dd>
            {describe(hours)}
            <span className="note">{now ? status(now, hours) : '\u00a0'}</span>
          </dd>
        </div>
        <div>
          <dt>Program pentru eliberarea avizelor</dt>
          <dd>{describe(avizHours)}</dd>
        </div>
      </dl>
    </>
  )
}

export const ClosureNote: React.FC<{ hours: Hours; closure: string }> = ({ hours, closure }) => {
  const { next } = useClosure(hours)
  return next ? (
    <p className="alert">
      <strong>{range(next.from, next.to)}:</strong> {closure}
    </p>
  ) : null
}

/** Current or past notices, newest first, sorted again in the browser by today's date. */
export const Notices: React.FC<{ notices: Notice[]; state: 'current' | 'past'; checked: string }> = ({ notices, state, checked }) => {
  const today = useNow()?.ymd ?? checked
  const shown = notices
    .filter((n) => (!n.validUntil || today <= n.validUntil) === (state === 'current'))
    .sort((a, b) => b.date.localeCompare(a.date))
  if (!shown.length) return <p>Niciun anunț în această listă.</p>
  return (
    <ol className="rows">
      {shown.map((n) => (
        <li key={n.date + n.title}>
          <p className="when">
            <time dateTime={n.date}>{formatDate(n.date)}</time>
          </p>
          <div>
            <h3>{keep(n.title)}</h3>
            <p>
              <Inline text={n.text} />
            </p>
            {n.links && (
              <p className="row-links">
                {n.links.map((l) => (
                  <A key={l.href} href={l.href}>
                    {keep(l.label)}
                  </A>
                ))}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}

export const CopyIban: React.FC<{ iban: string }> = ({ iban }) => {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      className="copy"
      onClick={() =>
        navigator.clipboard
          ?.writeText(iban.replace(/\s/g, ''))
          .then(() => setDone(true))
          .catch(() => setDone(false))
      }
    >
      <span aria-live="polite">{done ? 'Cont copiat' : 'Copiați contul'}</span>
    </button>
  )
}

'use client'
import React, { useState } from 'react'
import { DAYS, addDays, dayOn, formatDate, formatRange, isHoliday, weekday } from './dates'
import type { Hours, Now } from './dates'
import type { Notice } from './types'
import { A, Inline, keep } from './ui'
import { useNow } from './useNow'

/** A period that breaks only at the dash. */
const range = (from: string, to: string) => formatRange(from, to).replace(/ /g, '\u00a0').replace('–\u00a0', '– ')
const hour = (t: string) => t.replace(/^0/, '').replace(':00', '')
const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))

/** "luni–joi, 7–15" from the usual week. All open days are consecutive and share the same hours. */
export const describe = (h: Hours) => {
  const open = DAYS.filter((_, i) => h.week[i])
  const [from, to] = h.week.find(Boolean)!
  return `${open[0]}\u2060–\u2060${open.at(-1)}, ${hour(from)}\u2060–\u2060${hour(to)}`
}

/** A day the branch usually works, inside a period for which it announced nothing. */
const unannounced = (ymd: string, h: Hours) =>
  !!h.week[weekday(ymd)] && !isHoliday(ymd) && h.special.periods.some((p) => p.ask && p.from <= ymd && ymd <= p.to)

const status = (now: Now, h: Hours) => {
  if (isHoliday(now.ymd)) return 'Închis: azi este sărbătoare legală.'
  if (unannounced(now.ymd, h)) return 'Programul de azi nu este anunțat: sunați înainte.'
  const today = dayOn(now.ymd, h).hours
  if (today) {
    const [from, to] = today
    if (now.minutes < minutes(from)) return `Azi, program de la ${hour(from)} la ${hour(to)}.`
    if (now.minutes < minutes(to)) return `Deschis acum, până la ora ${hour(to)}.`
  }
  for (let i = 1; i < 40; i++) {
    const ymd = addDays(now.ymd, i)
    if (unannounced(ymd, h)) return 'Închis acum.'
    if (dayOn(ymd, h).hours) return `Închis acum. Următoarea zi obișnuită de program: ${DAYS[weekday(ymd)]}, ${formatDate(ymd)}.`
  }
  return 'Închis acum.'
}

/** Closures and unannounced days that are not over; the server-rendered page carries all of them. */
const usePeriods = (h: Hours) => {
  const now = useNow()
  return { now, periods: h.special.periods.filter((p) => p.text && (!now || now.ymd <= p.to)) }
}

type Props = { hours: Hours; documentHours: Hours; phone: string; phoneHref: string }

/** The dark band on the front page. */
export const Band: React.FC<Props> = ({ hours, documentHours, phone, phoneHref }) => {
  const { now, periods } = usePeriods(hours)
  return (
    <section className="band" aria-label="Program">
      <dl className="wrap">
        <div>
          <dt>Program cu publicul</dt>
          <dd>{describe(hours)}</dd>
          <dd className="small">{now ? status(now, hours) : '\u00a0'}</dd>
        </div>
        <div>
          <dt>Preluarea documentelor</dt>
          <dd>{describe(documentHours)}</dd>
          <dd className="small">Vineri nu este program cu publicul.</dd>
        </div>
        {periods.length ? (
          <div className="closed">
            {periods.map((p) => (
              <React.Fragment key={p.from}>
                <dt>{range(p.from, p.to)}</dt>
                <dd className="small">{p.text}</dd>
              </React.Fragment>
            ))}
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

export const ClosureNote: React.FC<{ hours: Hours }> = ({ hours }) => {
  const { periods } = usePeriods(hours)
  return periods.length ? (
    <div className="alert">
      {periods.map((p) => (
        <p key={p.from}>
          <strong>{range(p.from, p.to)}:</strong> {p.text}
        </p>
      ))}
    </div>
  ) : null
}

export const HoursList: React.FC<Pick<Props, 'hours' | 'documentHours'>> = ({ hours, documentHours }) => {
  const now = useNow()
  return (
    <>
      <ClosureNote hours={hours} />
      <dl className="facts">
        <div>
          <dt>Program obișnuit cu publicul</dt>
          <dd>
            {describe(hours)}
            <span className="note">{now ? status(now, hours) : '\u00a0'}</span>
          </dd>
        </div>
        <div>
          <dt>Preluarea documentelor</dt>
          <dd>
            {describe(documentHours)}
            <span className="note">Vineri nu este program cu publicul.</span>
          </dd>
        </div>
      </dl>
    </>
  )
}

/** Current or past notices, newest first, sorted again in the browser by today's date. */
export const Notices: React.FC<{ notices: Notice[]; state: 'current' | 'past'; checked: string; limit?: number }> = ({ notices, state, checked, limit }) => {
  const today = useNow()?.ymd ?? checked
  const shown = notices
    .filter((n) => (!n.validUntil || today <= n.validUntil) === (state === 'current'))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit)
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

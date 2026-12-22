'use client'
import React, { useState } from 'react'
import { DAYS, addDays, dayOn, formatDate, isHoliday, weekday } from './dates'
import type { Hours, Now } from './dates'
import type { Branch, Notice } from './types'
import { A, Inline, keep } from './ui'
import { useNow } from './useNow'

const hour = (t: string) => t.replace(/^0/, '').replace(':00', '')
const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))

/** "marți și joi, 10–13" from the usual week. All open days share the same hours. */
export const describe = (h: Hours) => {
  const open = DAYS.filter((_, i) => h.week[i])
  const [from, to] = h.week.find(Boolean)!
  return `${[open.slice(0, -1).join(', '), open.at(-1)].filter(Boolean).join(' și ')}, ${hour(from)}\u2060–\u2060${hour(to)}`
}

type Holiday = Branch['holiday']

const status = (now: Now, h: Hours, u: Holiday) => {
  const today = dayOn(now.ymd, h)
  if (today.kind === 'holiday' || isHoliday(now.ymd)) return 'Azi este sărbătoare legală: sunați înainte de vizită.'
  if (u.from <= now.ymd && now.ymd <= u.to)
    return today.hours ? 'Programul de azi nu este confirmat: sunați înainte.' : 'Azi nu este program cu publicul.'
  if (today.hours) {
    const [from, to] = today.hours
    if (now.minutes < minutes(from)) return `Azi, program de la ${hour(from)} la ${hour(to)}.`
    if (now.minutes < minutes(to)) return `Deschis acum, până la ora ${hour(to)}.`
  }
  for (let i = 1; i < 40; i++) {
    const ymd = addDays(now.ymd, i)
    // The next usual day may fall in the days without an announced schedule.
    if (u.from <= ymd && ymd <= u.to) break
    if (dayOn(ymd, h).hours) return `Închis acum. Următoarea zi obișnuită de program: ${DAYS[weekday(ymd)]}, ${formatDate(ymd)}.`
  }
  return 'Închis acum.'
}

/** Shown until the last day without an announced schedule; the exported page always carries it. */
const useHoliday = (u: Holiday) => {
  const now = useNow()
  return { now, show: !now || now.ymd <= u.to }
}

type Props = { hours: Hours; workHours: string; holiday: Holiday }

/** The strip with the hours on the front page. */
export const Band: React.FC<Props & { phone: string; phoneHref: string }> = ({ hours, workHours, holiday, phone, phoneHref }) => {
  const { now, show } = useHoliday(holiday)
  return (
    <section className="band" aria-label="Program">
      <dl className="wrap">
        <div>
          <dt>Program cu publicul</dt>
          <dd>{describe(hours)}</dd>
          <dd className="small">{now ? status(now, hours, holiday) : '\u00a0'}</dd>
        </div>
        <div>
          <dt>Telefon</dt>
          <dd>
            <a href={phoneHref}>{phone}</a>
          </dd>
          <dd className="small">Program de lucru: {keep(workHours)}</dd>
        </div>
        {show && (
          <div className="is-now">
            <dt>{holiday.title}</dt>
            <dd className="small">{keep(holiday.text)}</dd>
          </div>
        )}
      </dl>
    </section>
  )
}

export const HolidayNote: React.FC<{ holiday: Holiday }> = ({ holiday }) =>
  useHoliday(holiday).show ? (
    <p className="alert">
      <strong>{holiday.title}.</strong> {keep(holiday.text)}
    </p>
  ) : null

export const HoursList: React.FC<Props> = ({ hours, workHours, holiday }) => {
  const now = useNow()
  return (
    <>
      <HolidayNote holiday={holiday} />
      <dl className="facts">
        <div>
          <dt>Program obișnuit cu publicul</dt>
          <dd>
            {describe(hours)}
            <span className="note">{now ? status(now, hours, holiday) : '\u00a0'}</span>
          </dd>
        </div>
        <div>
          <dt>Program de lucru</dt>
          <dd>{keep(workHours)}</dd>
        </div>
      </dl>
    </>
  )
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

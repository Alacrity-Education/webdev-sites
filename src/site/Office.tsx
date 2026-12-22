'use client'
import React, { useState } from 'react'
import { DAYS, addDays, dayNumber, dayOn, formatDate, formatRange, monthName, todayInWeek, weekday } from './dates'
import type { DayHours, Hours, Now } from './dates'
import type { Notice } from './types'
import { A, Inline, keep } from './ui'
import { useNow } from './useNow'

/** A period that breaks only at the dash. */
const range = (from: string, to: string) => formatRange(from, to).replace(/ /g, '\u00a0').replace('–\u00a0', '– ')
const hour = (t: string) => t.replace(/^0/, '').replace(':00', '')
const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))
const span = (h: NonNullable<DayHours>) => `${hour(h[0])}\u2060–\u2060${hour(h[1])}`
const WORKDAYS = [0, 1, 2, 3, 4]

/** The usual week with days that share their hours put together: [["luni și miercuri", "11–15"], …]. */
const together = (h: Hours) => {
  const groups = new Map<string, string[]>()
  h.week.forEach((d, i) => d && groups.set(span(d), [...(groups.get(span(d)) ?? []), DAYS[i]!]))
  return [...groups].map(([hours, days]) => [days.length > 1 ? `${days.slice(0, -1).join(', ')} și ${days.at(-1)}` : days[0]!, hours] as const)
}

const status = (now: Now, h: Hours): [string, string?] => {
  const today = dayOn(now.ymd, h)
  if (today.kind === 'holiday') return ['Sărbătoare legală', 'Sunați înainte de vizită.']
  if (today.hours && now.minutes < minutes(today.hours[1]))
    return now.minutes < minutes(today.hours[0])
      ? [`Program de la ${hour(today.hours[0])} la ${hour(today.hours[1])}`]
      : ['Deschis acum', `Până la ora ${hour(today.hours[1])}.`]
  const label = today.hours ? 'Programul s-a încheiat' : 'Fără program cu publicul'
  for (let i = 1; i < 40; i++) {
    const ymd = addDays(now.ymd, i)
    const next = dayOn(ymd, h).hours
    if (next) return [label, `Următorul program: ${DAYS[weekday(ymd)]}, ${formatDate(ymd)}, ${span(next)}.`]
  }
  return [label]
}

/** The days with their own hours, until the last of them has passed. */
const useSpecial = (h: Hours) => {
  const now = useNow()
  const { periods } = h.special
  const last = periods.at(-1)
  return { now, periods: last && (!now || now.ymd <= last.to) ? periods : [] }
}

/** The dark band on the front page. */
export const Band: React.FC<{ hours: Hours; phone: string; phoneHref: string }> = ({ hours, phone, phoneHref }) => {
  const { now, periods } = useSpecial(hours)
  const [label, detail] = now ? status(now, hours) : ['\u00a0']
  return (
    <section className="band" aria-label="Program">
      <dl className="wrap">
        <div>
          <dt>Program obișnuit cu publicul</dt>
          {together(hours).map(([days, time]) => (
            <dd key={days}>
              {days}, {time}
            </dd>
          ))}
        </div>
        <div>
          <dt>Azi</dt>
          <dd>{label}</dd>
          {detail && <dd className="small">{keep(detail)}</dd>}
        </div>
        {periods.length ? (
          <div>
            <dt>Program de sărbători</dt>
            <dd>{range(periods[0]!.from, periods.at(-1)!.to)}</dd>
            <dd className="small">
              <A href="/contact#sarbatori">Vedeți orele, zi cu zi</A>
            </dd>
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

/** Monday to Friday. Today is marked, and highlighted only when the usual hours apply. */
export const WeekHours: React.FC<{ hours: Hours }> = ({ hours }) => {
  const now = useNow()
  const today = now && todayInWeek(now, hours)
  return (
    <dl className="days">
      {WORKDAYS.map((i) => (
        <div key={i} data-closed={!hours.week[i] || undefined} data-today={(today && today.row === i && today.usual) || undefined}>
          <dt>{DAYS[i]}</dt>
          <dd>
            {hours.week[i] ? span(hours.week[i]!) : 'fără program cu publicul'}
            {today && today.row === i && <span className="note"> ({today.usual ? 'azi' : 'azi, alt program'})</span>}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export const HolidayHours: React.FC<{ hours: Hours; children: React.ReactNode }> = ({ hours, children }) => {
  const { now, periods } = useSpecial(hours)
  if (!periods.length) return null
  return (
    <div id="sarbatori">
      <h3>Program de sărbători, {range(periods[0]!.from, periods.at(-1)!.to)}</h3>
      <dl className="days">
        {periods.map((p) => {
          const today = !!now && p.from <= now.ymd && now.ymd <= p.to
          return (
            <div key={p.from} data-today={today || undefined} data-closed={!p.hours || undefined}>
              <dt>{p.from === p.to ? `${DAYS[weekday(p.from)]}, ${dayNumber(p.from)} ${monthName(p.from)}` : range(p.from, p.to).replace(/\u00a0\d{4}$/, '')}</dt>
              <dd>
                {p.hours ? span(p.hours) : p.note}
                {today && <span className="note"> (azi)</span>}
              </dd>
            </div>
          )
        })}
      </dl>
      {children}
    </div>
  )
}

export const HolidayNote: React.FC<{ hours: Hours }> = ({ hours }) => {
  const { periods } = useSpecial(hours)
  return periods.length ? (
    <p className="alert">
      <strong>{range(periods[0]!.from, periods.at(-1)!.to)}:</strong> filiala are alte ore și zile fără program.{' '}
      <A href="/contact#sarbatori">Vedeți programul de sărbători</A>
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

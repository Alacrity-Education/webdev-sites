'use client'
import React, { useState } from 'react'
import { DAYS, addDays, dayOn, formatDate, weekday } from './dates'
import type { Hours, Now } from './dates'
import type { Notice, ServiceHours, Unconfirmed } from './types'
import { A, Inline, keep } from './ui'
import { useNow } from './useNow'

const hour = (t: string) => t.replace(/^0/, '').replace(':00', '')
const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))

/** "luni–joi, orele 9–15" from the usual week; all open days share the same hours and follow one another. */
const describe = (h: Hours) => {
  const open = DAYS.filter((_, i) => h.week[i])
  const [from, to] = h.week.find(Boolean)!
  return `${open[0]}\u2060–\u2060${open.at(-1)}, orele\u00a0${hour(from)}\u2060–\u2060${hour(to)}`
}

/** No status while the holiday schedule is unknown: the note about calling first says it all. */
const status = (now: Now, h: Hours, u: Unconfirmed) => {
  if (u.from <= now.ymd && now.ymd <= u.to) return 'Zilele de sărbătoare pot schimba programul.'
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

/** Shown until the last day without an announced schedule; the exported page always carries it. */
const useUnconfirmed = (u: Unconfirmed) => {
  const now = useNow()
  return { now, show: !now || now.ymd <= u.to }
}

type Props = { hours: ServiceHours[]; unconfirmed: Unconfirmed }

/** The strip with the hours on the front page. */
export const Band: React.FC<Props & { phone: string; phoneHref: string }> = ({ hours, unconfirmed, phone, phoneHref }) => {
  const { now, show } = useUnconfirmed(unconfirmed)
  const [main, aviz] = hours
  return (
    <section className="band" aria-label="Program">
      <dl className="wrap">
        <div>
          <dt>{main!.label}</dt>
          <dd>{describe(main!.hours)}</dd>
          <dd className="small">{now ? status(now, main!.hours, unconfirmed) : '\u00a0'}</dd>
        </div>
        <div>
          <dt>{aviz!.label}</dt>
          <dd>{describe(aviz!.hours)}</dd>
          <dd className="small">
            <Inline text={`Sursa: ${aviz!.source}`} />
          </dd>
        </div>
        {show ? (
          <div className="is-now">
            <dt>{unconfirmed.title}</dt>
            <dd className="small">
              <Inline text={unconfirmed.text} />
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

export const HolidayNote: React.FC<{ unconfirmed: Unconfirmed }> = ({ unconfirmed }) => {
  const { show } = useUnconfirmed(unconfirmed)
  return show ? (
    <p className="alert">
      <strong>{unconfirmed.title}.</strong> <Inline text={unconfirmed.text} />
    </p>
  ) : null
}

export const HoursList: React.FC<Props> = ({ hours, unconfirmed }) => {
  const now = useNow()
  return (
    <>
      <HolidayNote unconfirmed={unconfirmed} />
      <dl className="facts">
        {hours.map((s, i) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>
              {describe(s.hours)}
              <span className="note">
                <Inline text={`Sursa: ${s.source}.`} />
              </span>
              {i === 0 && <span className="note">{now ? status(now, s.hours, unconfirmed) : '\u00a0'}</span>}
            </dd>
          </div>
        ))}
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

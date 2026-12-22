'use client'
import React from 'react'
import { DAYS, formatDate, formatRange, weekday } from './dates'
import type { Branch, Closure, Notice } from './types'
import { A, Inline, keep } from './ui'
import { useNow } from './useNow'

/** A period that breaks only at the dash. */
const range = (from: string, to: string) => formatRange(from, to).replace(/ /g, '\u00a0').replace('–\u00a0', '– ')
const resumes = (c: Closure) => `Se reia ${DAYS[weekday(c.resume)]}, ${formatDate(c.resume).replace(/ /g, '\u00a0')}.`

/** True until the day before the public service starts again; the server-rendered page always carries it. */
const useClosed = (c: Closure) => {
  const now = useNow()
  return !now || now.ymd < c.resume
}

/** The blue band under the drawing on the front page. */
export const Band: React.FC<{ closure: Closure; contact: Branch['contact'] }> = ({ closure, contact }) => {
  const closed = useClosed(closure)
  return (
    <section className="band" aria-label="Program și contact">
      <dl className="wrap">
        {closed ? (
          <div>
            <dt>{range(closure.from, closure.to)}</dt>
            <dd>{closure.text}</dd>
            <dd className="small">{resumes(closure)}</dd>
          </div>
        ) : (
          <div>
            <dt>Program cu publicul</dt>
            <dd>Sunați înainte să veniți</dd>
            <dd className="small">Orele nu sunt afișate pe site-ul oficial.</dd>
          </div>
        )}
        <div>
          <dt>Secretariat</dt>
          <dd>
            <a href={contact.phoneHref}>{contact.phone}</a>
          </dd>
          <dd className="small">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </dd>
        </div>
        <div>
          <dt>Sediul</dt>
          <dd className="small">{keep(contact.address)}</dd>
        </div>
      </dl>
    </section>
  )
}

export const ClosureNote: React.FC<{ closure: Closure }> = ({ closure }) =>
  useClosed(closure) ? (
    <p className="alert">
      <strong>{range(closure.from, closure.to)}:</strong> {closure.text} {resumes(closure)}
    </p>
  ) : null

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
            {n.when ? keep(n.when) : <time dateTime={n.date}>{formatDate(n.date)}</time>}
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

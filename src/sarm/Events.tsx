'use client'
import React from 'react'
import { formatRange, type Now } from './dates'
import { fmt } from './fmt'
import type { EventDoc } from './types'
import { A, Actions } from './ui'
import { useNow } from './useNow'

const days = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 864e5)
const count = (n: number) => (n === 1 ? 'mâine' : `peste ${n}${n % 100 >= 20 || n % 100 === 0 ? ' de' : ''} zile`)

/** In Romanian time, in the browser: a static page cannot know what day it is read. */
const status = (e: EventDoc, now: Now | null) => {
  if (!now) return ''
  if (now.ymd < e.start) return `Începe ${count(days(now.ymd, e.start))}`
  if (now.ymd <= e.end) return 'Se desfășoară acum'
  return e.announcedOnly ? '' : 'Încheiat'
}

export const EventRows: React.FC<{ events: EventDoc[] }> = ({ events }) => {
  const now = useNow()
  return (
    <ol className="event-rows">
      {events.map((e) => {
        const s = status(e, now)
        return (
          <li key={e.id}>
            <p className="event-date">
              <time dateTime={e.start}>{fmt(formatRange(e.start, e.end))}</time>
            </p>
            <div>
              <h3>{e.href ? <A href={e.href}>{fmt(e.title)}</A> : fmt(e.title)}</h3>
              <p>{fmt(e.place)}</p>
              {e.summary && <p>{fmt(e.summary)}</p>}
              {e.announcedOnly && <p className="note">Anunțat în calendar; SARM nu a publicat detalii.</p>}
            </div>
            <p className={`event-status${s === 'Încheiat' ? '' : ' is-live'}`}>{s}</p>
          </li>
        )
      })}
    </ol>
  )
}

/** The front page's one announcement. `built` is the day of the build, used until the browser knows better. */
export const NextEvent: React.FC<{ events: EventDoc[]; built: string }> = ({ events, built }) => {
  const now = useNow()
  const today = now?.ymd ?? built
  const next = events.find((e) => e.end >= today)
  if (!next)
    return (
      <div className="next">
        <div>
          <h2>Evenimente</h2>
          <p>Toate evenimentele din calendarul publicat s-au încheiat.</p>
          <Actions
            links={[
              { label: 'Calendarul evenimentelor', href: '/evenimente' },
              { label: 'Anunțuri pe Facebook', href: 'https://www.facebook.com/sarm.ro' },
            ]}
          />
        </div>
      </div>
    )
  return (
    <div className="next">
      {/patagonia/.test(next.slug) && <Ring />}
      <div>
        <p className="kicker">
          {!now
            ? 'Următorul eveniment'
            : now.ymd < next.start
              ? `Următorul eveniment: ${status(next, now).toLowerCase()}`
              : status(next, now)}
        </p>
        <h2>{fmt(next.title)}</h2>
        <p className="next-when">
          {fmt(formatRange(next.start, next.end))}, {fmt(next.place)}
        </p>
        {next.summary && <p>{fmt(next.summary)}</p>}
        <Actions
          links={[
            ...(next.href ? [{ label: 'Detalii', href: next.href }] : []),
            { label: 'Tot calendarul', href: '/evenimente' },
          ]}
        />
      </div>
    </div>
  )
}

/** The annular eclipse at maximum. */
const Ring = () => (
  <svg className="ring" viewBox="0 0 200 200" aria-hidden="true">
    <circle cx="100" cy="100" r="94" fill="#ffc61a" />
    <circle cx="100" cy="100" r="86" fill="#0f2a56" />
  </svg>
)

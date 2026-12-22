'use client'
import React from 'react'

import { formatDate, formatRange, type Hours, openStatus } from '@/components/SiteMenu/dates'
import { useNow } from '@/components/SiteMenu/useNow'

import type { Duty, Leave } from './content'

/** "Deschis acum, până la 16:00". Empty until the browser knows the time. */
export const OpenNow: React.FC<{ hours: Hours }> = ({ hours }) => {
  const now = useNow()
  if (!now) return null
  const s = openStatus(now, hours)
  return (
    <span className={s.open ? 'status status--open' : 'status'}>
      {s.label}
      {s.detail && `, ${s.detail}`}
    </span>
  )
}

/** Announced leaves; those that have ended disappear by themselves. */
export const LeaveList: React.FC<{ leaves: Leave[]; read: string }> = ({ leaves, read }) => {
  const now = useNow()
  const shown = now ? leaves.filter((l) => l.to >= now.ymd) : leaves
  if (!shown.length)
    return <p>Niciun concediu în curs sau viitor în anunțurile citite la {formatDate(read)}.</p>
  return (
    <ul className="leaves">
      {shown.map((l) => (
        <li key={l.name}>
          <strong>{l.name}</strong>, {l.town}
          <br />
          {formatRange(l.from, l.to)}
          {now && (
            <span className="status">{l.from <= now.ymd ? 'în concediu acum' : 'urmează'}</span>
          )}
        </li>
      ))}
    </ul>
  )
}

/** A notary's own leave, beside the office in the list. */
export const OnLeave: React.FC<{ leave: Leave }> = ({ leave }) => {
  const now = useNow()
  if (now && leave.to < now.ymd) return null
  return <p className="notary__leave">Concediu: {formatRange(leave.from, leave.to)}</p>
}

/** The duty roster, once the chamber publishes one: only entries that have not ended. */
export const RosterList: React.FC<{ roster: Duty[] }> = ({ roster }) => {
  const now = useNow()
  const shown = now ? roster.filter((d) => d.to >= now.ymd) : roster
  return (
    <ul className="leaves">
      {shown.map((d) => (
        <li key={d.from + d.name}>
          <strong>{formatRange(d.from, d.to)}</strong>
          <br />
          {d.name}, <a href={`tel:${d.phone.replace(/ /g, '')}`}>{d.phone}</a>
        </li>
      ))}
    </ul>
  )
}

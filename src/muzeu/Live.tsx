'use client'
import React from 'react'
import { openStatus, type Hours } from './dates'
import { useNow } from './useNow'

/** Open or closed now, in Romanian time. Without scripts it prints the plain rule. */
export const OpenNow: React.FC<{ hours: Hours; fallback: string }> = ({ hours, fallback }) => {
  const now = useNow()
  const s = now && openStatus(now, hours)
  return (
    <p className={`open-now${s?.open ? ' is-open' : ''}`}>
      <span>
        {s ? (
          <>
            <strong>{s.label}</strong>
            {s.detail && `, ${s.detail}`}
          </>
        ) : (
          fallback
        )}
      </span>
    </p>
  )
}

type Dated = { key: string; start: string; end: string; node: React.ReactNode }

/**
 * Exhibitions that are open today, or those already closed. The page is built once,
 * so the list is worked out again in the browser; `built` is the day of the build.
 */
export const ByDate: React.FC<{
  items: Dated[]
  built: string
  show: 'current' | 'past'
  limit?: number
  empty: React.ReactNode
}> = ({ items, built, show, limit, empty }) => {
  const today = useNow()?.ymd ?? built
  const kept = items.filter((i) => (show === 'past' ? i.end < today : i.end >= today)).slice(0, limit)
  if (!kept.length) return <>{empty}</>
  return (
    <ul className={`cards${show === 'current' ? ' cards-large' : ''}`}>
      {kept.map((i) => (
        <React.Fragment key={i.key}>{i.node}</React.Fragment>
      ))}
    </ul>
  )
}

/** Upcoming, open or over: known only in the browser. */
export const State: React.FC<{ start: string; end: string; exhibition: boolean }> = ({ start, end, exhibition }) => {
  const today = useNow()?.ymd
  if (!today) return null
  if (end < today) return <p className="state">{exhibition ? 'Expoziție încheiată' : 'Eveniment încheiat'}</p>
  if (start > today) return <p className="state is-on">În curând</p>
  return <p className="state is-on">{exhibition ? 'Se poate vizita acum' : 'Are loc acum'}</p>
}

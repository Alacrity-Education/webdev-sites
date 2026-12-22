'use client'
import React from 'react'

import { formatDate, type Now } from './dates'
import { useNow } from './useNow'

export type Period = { from: string; to: string }

/** Calls open at 9.00 on the first day and close at 23.59 on the last. */
const state = ({ from, to }: Period, { ymd, minutes }: Now) =>
  ymd < from || (ymd === from && minutes < 540) ? 'soon' : ymd <= to ? 'open' : 'closed'

/** "Deschisă", "Se deschide…" or "Încheiată", worked out in the browser so that it never goes stale. */
export const CallState: React.FC<Period> = (p) => {
  const now = useNow()
  // Before the browser takes over, show nothing rather than a guess.
  if (!now) return null
  const s = state(p, now)
  return (
    <span className={`state state--${s}`}>
      {s === 'open'
        ? 'Deschisă'
        : s === 'soon'
          ? `Se deschide la ${formatDate(p.from)}`
          : 'Încheiată'}
    </span>
  )
}

/** Keeps the entries that have not ended (`active`) or those that have (`archive`). `asOf` stands in until the browser knows the date. */
export const ByState: React.FC<{
  which: 'active' | 'archive'
  asOf: string
  items: (Period & { key: string; node: React.ReactNode })[]
  none?: React.ReactNode
}> = ({ which, asOf, items, none }) => {
  const today = useNow()?.ymd ?? asOf
  const shown = items.filter((i) => i.to >= today === (which === 'active'))
  if (!shown.length) return <>{none}</>
  return (
    <>
      {shown.map((i) => (
        <React.Fragment key={i.key}>{i.node}</React.Fragment>
      ))}
    </>
  )
}

/** Shown up to and including `until`. */
export const Until: React.FC<{ until: string; asOf: string; children: React.ReactNode }> = ({
  until,
  asOf,
  children,
}) => ((useNow()?.ymd ?? asOf) <= until ? <>{children}</> : null)

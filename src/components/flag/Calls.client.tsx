'use client'
import React from 'react'

import { formatDate, type Now } from './dates'
import { useNow } from './useNow'

export type Period = { from: string; fromHour?: string; to: string; toHour?: string }

const stamp = (n: Now) =>
  `${n.ymd} ${String(Math.floor(n.minutes / 60)).padStart(2, '0')}:${String(n.minutes % 60).padStart(2, '0')}`

const state = (p: Period, now: string) =>
  now < `${p.from} ${p.fromHour ?? '00:00'}`
    ? 'soon'
    : now < `${p.to} ${p.toHour ?? '23:59'}`
      ? 'open'
      : 'closed'

/** "Deschis" or "Închis", worked out in the browser so that it never goes stale.
 *  `checked` is the day the site was built from: a deadline before it has passed for good. */
export const CallState: React.FC<Period & { checked: string }> = ({ checked, ...p }) => {
  const now = useNow()
  if (!now && p.to >= checked) return null
  const s = now ? state(p, stamp(now)) : 'closed'
  return (
    <span className={`state state--${s}`}>
      {s === 'open' ? 'Deschis' : s === 'soon' ? `Se deschide la ${formatDate(p.from)}` : 'Închis'}
    </span>
  )
}

/** The calls open now, or what to show when there are none. */
export const OpenCalls: React.FC<{
  calls: (Period & { title: string; href: string })[]
  none: React.ReactNode
}> = ({ calls, none }) => {
  const now = useNow()
  const open = now ? calls.filter((c) => state(c, stamp(now)) === 'open') : []
  if (!open.length) return <>{none}</>
  return (
    <ul>
      {open.map((c) => (
        <li key={c.href}>
          <a href={c.href}>{c.title}</a>, până la {formatDate(c.to)}
          {c.toHour && `, ora ${c.toHour}`}
        </li>
      ))}
    </ul>
  )
}

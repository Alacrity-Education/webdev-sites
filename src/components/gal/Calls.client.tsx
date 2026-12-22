'use client'
import React from 'react'

import { formatDate } from './dates'
import { useNow } from './useNow'

type Period = { from: string; to: string }

const state = ({ from, to }: Period, today: string) =>
  today < from ? 'soon' : today <= to ? 'open' : 'closed'

/** "Deschis" or "Închis", worked out in the browser so that it never goes stale. */
export const CallState: React.FC<Period> = (p) => {
  const now = useNow()
  // Before the browser takes over, show nothing rather than a guess.
  if (!now) return null
  const s = state(p, now.ymd)
  return (
    <span className={`state state--${s}`}>
      {s === 'open' ? 'Deschis' : s === 'soon' ? `Se deschide la ${formatDate(p.from)}` : 'Închis'}
    </span>
  )
}

/** The calls open today, or the sentence given for when there are none. */
export const OpenCalls: React.FC<{
  calls: (Period & { title: string; href: string })[]
  none: React.ReactNode
}> = ({ calls, none }) => {
  const now = useNow()
  const open = now ? calls.filter((c) => state(c, now.ymd) === 'open') : []
  if (!open.length) return <>{none}</>
  return (
    <ul>
      {open.map((c) => (
        <li key={c.href}>
          <a href={c.href}>{c.title}</a>, până la {formatDate(c.to)}
        </li>
      ))}
    </ul>
  )
}

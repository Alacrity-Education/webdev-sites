'use client'
import Link from 'next/link'
import React from 'react'

import { formatDate, type Now } from './dates'
import { useNow } from './useNow'

type Period = { from: string; to: string }

/** Calls open at 09:00 and close at 23:59, Romanian time. */
const state = ({ from, to }: Period, now: Now) => {
  if (now.ymd < from || (now.ymd === from && now.minutes < 9 * 60)) return 'soon'
  return now.ymd <= to ? 'open' : 'closed'
}

/** "Deschis" or "Închis", worked out in the browser so that it never goes stale. */
export const CallState: React.FC<Period> = (p) => {
  const now = useNow()
  // Before the browser takes over, show nothing rather than a guess.
  if (!now) return null
  const s = state(p, now)
  return (
    <span className={`state state--${s}`}>
      {s === 'open' ? 'Deschis' : s === 'soon' ? 'Se deschide' : 'Închis'}
    </span>
  )
}

/** The calls open now, or the text given for when there are none. */
export const OpenCalls: React.FC<{
  calls: (Period & { title: string; href: string })[]
  none: React.ReactNode
}> = ({ calls, none }) => {
  const now = useNow()
  const open = now ? calls.filter((c) => state(c, now) === 'open') : []
  if (!open.length) return <>{none}</>
  return (
    <ul className="open-calls">
      {open.map((c) => (
        <li key={c.href}>
          <Link href={c.href}>{c.title}</Link>
          <span>Termen: {formatDate(c.to)}, ora 23:59</span>
        </li>
      ))}
    </ul>
  )
}

'use client'
import React from 'react'

import { formatDate, type Now } from '@/lib/dates'
import { useNow } from '@/lib/useNow'

export type CallDates = { start?: string; end?: string; closes?: string }
type State = 'open' | 'soon' | 'closed'

/** Calls open at 09:00 on the first day and close at `closes` on the last one, Romanian time. */
export const stateAt = (c: CallDates, now: Now): State => {
  if (!c.start || !c.end) return 'closed'
  const at = (ymd: string, hhmm: string) => `${ymd} ${hhmm}`
  const t = at(now.ymd, `${String(Math.floor(now.minutes / 60)).padStart(2, '0')}:${String(now.minutes % 60).padStart(2, '0')}`)
  if (t < at(c.start, '09:00')) return 'soon'
  return t <= at(c.end, c.closes ?? '23:59') ? 'open' : 'closed'
}

const LABEL: Record<State, string> = { open: 'Deschis', soon: 'Urmează', closed: 'Închis' }

export const CallBadge = (call: CallDates) => {
  const now = useNow()
  // Before the page knows the time: closed if the call had ended when the site was built.
  const state = now ? stateAt(call, now) : 'closed'
  return <span className={`badge badge--${state}`}>{LABEL[state]}</span>
}

/** Lists the calls that are open now. While there is none, shows `children`. */
export const OpenCalls = ({ calls, children }: { calls: (CallDates & { title: string; href: string })[]; children: React.ReactNode }) => {
  const now = useNow()
  const open = now ? calls.filter((c) => stateAt(c, now) === 'open') : []
  if (!open.length) return <>{children}</>
  return (
    <>
      <p className="plate__title">{open.length === 1 ? 'Un apel deschis' : `${open.length} apeluri deschise`}</p>
      <ul className="plate__calls">
        {open.map((c) => (
          <li key={c.href + c.start}>
            <a href={c.href}>{c.title}</a>, depunere până la {formatDate(c.end!)}, ora {c.closes ?? '23:59'}
          </li>
        ))}
      </ul>
    </>
  )
}

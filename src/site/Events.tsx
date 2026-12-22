'use client'
import React from 'react'

import { DAYS, formatDate, formatRange, openStatus, weekday } from './dates'
import { noBreak } from './text'
import type { EventDoc } from './types'
import { useNow } from './useNow'
import { A } from './ui'

type Status = 'future' | 'on' | 'past' | null
const useStatus = (e: EventDoc): { status: Status; open?: ReturnType<typeof openStatus> } => {
  const now = useNow()
  if (!now) return { status: null }
  const end = e.end ?? e.start
  const lastDay = e.hours?.at(-1)
  const closed = lastDay && now.ymd === lastDay.to && now.minutes >= Number(lastDay.hours[1].slice(0, 2)) * 60
  if (now.ymd > end || closed) return { status: 'past' }
  if (now.ymd < e.start) return { status: 'future' }
  return {
    status: 'on',
    open: e.hours && openStatus(now, { week: Array(7).fill(null), special: { periods: e.hours } }),
  }
}

/** The front page's note about the exhibition that is on. */
export const EventNow: React.FC<{ event: EventDoc }> = ({ event }) => {
  const { status, open } = useStatus(event)
  const past = status === 'past'
  return (
    <div>
      <h2>{event.title}</h2>
      <p>
        {past ? `S-a încheiat pe ${formatDate(event.end ?? event.start)}.` : `${event.place}, până pe ${formatDate(event.end ?? event.start)}. Intrare liberă.`}
      </p>
      <p>
        {open && (
          <strong>
            {open.label}
            {open.detail && `, ${open.detail}`}.{' '}
          </strong>
        )}
        <A href="/evenimente">{past ? 'Evenimente' : 'Program și detalii'}</A>
      </p>
    </div>
  )
}

const LABEL = { future: 'urmează', on: 'în desfășurare', past: 'încheiat' }

export const EventRow: React.FC<{ event: EventDoc; heading?: 'h2' | 'h3' }> = ({ event: e, heading: H = 'h3' }) => {
  const { status, open } = useStatus(e)
  return (
    <li>
      <p className="when">
        {noBreak(formatRange(e.start, e.end))}
        {!e.end && (
          <span>
            {DAYS[weekday(e.start)]}
            {e.time && `, ora ${e.time}`}
          </span>
        )}
      </p>
      <div>
        <H>
          {noBreak(e.title)}
          {(status === 'on' || status === 'future') && <span className="tag">{LABEL[status]}</span>}
        </H>
        {e.place && <p>{noBreak(e.place)}</p>}
        <p>
          {noBreak(e.text)}
          {e.free && ' Intrare liberă.'}
        </p>
        {e.hours && status !== 'past' && (
          <p>
            {open?.open && <strong>Deschis acum. </strong>}
            Program: {e.hours.map((h) => `${formatRange(h.from, h.to)}, ${h.hours.join('–')}`).join('; ')}.
          </p>
        )}
        <p>
          <A href={e.source}>Anunțul școlii</A>
        </p>
      </div>
    </li>
  )
}

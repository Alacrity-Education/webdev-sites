'use client'
import React from 'react'
import { formatDate, formatRange } from './dates'
import type { EventDoc } from './types'
import { A, Inline, keep } from './ui'
import { useNow } from './useNow'

const Row: React.FC<{ e: EventDoc }> = ({ e }) => (
  <li className="event">
    <time dateTime={e.start}>{formatRange(e.start, e.end)}</time>
    <div>
      <h3>{e.href ? <A href={e.href}>{keep(e.title)}</A> : keep(e.title)}</h3>
      {e.place && <p className="place">{e.place}</p>}
      <p>
        <Inline text={e.summary} />
      </p>
      <p className="source">
        <A href={e.source}>Sursa</A>
      </p>
    </div>
  </li>
)

/** `checked` stands in for today until the browser knows the date in Romania. */
export const EventList: React.FC<{ events: EventDoc[]; checked: string; limit?: number; upcoming?: boolean }> = ({
  events,
  checked,
  limit,
  upcoming,
}) => {
  const today = useNow()?.ymd ?? checked
  const next = events.filter((e) => (e.end ?? e.start) >= today).reverse()
  const past = events.filter((e) => (e.end ?? e.start) < today)
  return (
    <>
      {next.length > 0 ? (
        <>
          <h3 className="list-title">Urmează</h3>
          <ol className="events">
            {next.map((e) => (
              <Row key={e.id} e={e} />
            ))}
          </ol>
        </>
      ) : (
        upcoming && (
          <p className="todo">
            <strong>De completat de instituție:</strong> evenimentele viitoare. Niciunul nu era publicat pe{' '}
            {formatDate(checked)}.
          </p>
        )
      )}
      <h3 className="list-title">Au avut loc</h3>
      <ol className="events">
        {past.slice(0, limit).map((e) => (
          <Row key={e.id} e={e} />
        ))}
      </ol>
    </>
  )
}

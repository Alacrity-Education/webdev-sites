'use client'
import React from 'react'
import { formatDate } from './dates'
import type { EventDoc } from './types'
import { A, Inline, keep } from './ui'
import { useNow } from './useNow'

const List: React.FC<{ events: EventDoc[] }> = ({ events }) => (
  <ol className="events">
    {events.map((e) => (
      <li className="event" key={e.id}>
        <p className="when">{keep(e.when)}</p>
        <div>
          <h3>{keep(e.title)}</h3>
          {e.place && <p className="place">{keep(e.place)}</p>}
          {e.text && (
            <p>
              <Inline text={e.text} />
            </p>
          )}
          {e.href && (
            <p>
              <A href={e.href}>{e.href.startsWith('/') ? 'Detalii' : 'Anunțul oficial'}</A>
            </p>
          )}
        </div>
      </li>
    ))}
  </ol>
)

/** The list splits itself by today's date in Romania; `checked` stands in until the browser knows it. */
export const Calendar: React.FC<{ events: EventDoc[]; checked: string; short?: boolean }> = ({ events, checked, short }) => {
  const today = useNow()?.ymd ?? checked
  const next = events.filter((e) => e.end >= today)
  const past = events.filter((e) => e.end < today).reverse()
  return (
    <>
      {!short && <h2 id="urmeaza">Urmează</h2>}
      {next.length > 0 && <List events={short ? next.slice(0, 3) : next} />}
      {(!short || next.length === 0) && (
        <p className="todo">
          <strong>De completat de instituție:</strong>{' '}
          {keep(`programul pe 2027. Pe ${formatDate(checked)} nu era publicat niciun eveniment după 24 decembrie 2026.`)}
        </p>
      )}
      {!short && past.length > 0 && (
        <>
          <h2 id="incheiate" className="past-title">
            Au trecut
          </h2>
          <List events={past} />
        </>
      )}
    </>
  )
}

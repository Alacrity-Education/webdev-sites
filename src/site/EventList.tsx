'use client'
import React, { useState } from 'react'
import { formatDate, formatRange } from './dates'
import type { EventDoc } from './types'
import { A, Inline, Picture, keep } from './ui'
import { useNow } from './useNow'

/** `checked` stands in for today until the browser knows the date in Romania. */
const split = (events: EventDoc[], today: string) => ({
  next: events.filter((e) => (e.end ?? e.start) >= today).reverse(),
  past: events.filter((e) => (e.end ?? e.start) < today),
})

const None: React.FC<{ checked: string }> = ({ checked }) => (
  <p className="todo">
    <strong>De completat de instituție:</strong> evenimentele viitoare. Niciunul nu era anunțat pe site-ul oficial la{' '}
    {keep(formatDate(checked))}.
  </p>
)

const Facts: React.FC<{ e: EventDoc }> = ({ e }) => (
  <p className="place">{keep([e.place, e.time].filter(Boolean).join(', '))}</p>
)

/** The next events, or the latest ones when nothing is announced. */
export const EventCards: React.FC<{ events: EventDoc[]; checked: string; limit: number }> = ({
  events,
  checked,
  limit,
}) => {
  const { next, past } = split(events, useNow()?.ymd ?? checked)
  const shown = next.length ? next : past
  return (
    <>
      {!next.length && <None checked={checked} />}
      <h3 className="list-title">{next.length ? 'Urmează' : 'Cele mai recente anunțuri'}</h3>
      <ol className="cards posters">
        {shown.slice(0, limit).map((e) => (
          <li className="card" key={e.id}>
            {e.image && <Picture image={e.image} alt="" sizes="(min-width: 960px) 24rem, (min-width: 640px) 50vw, 100vw" />}
            <div>
              <time dateTime={e.start}>{keep(e.days ?? formatRange(e.start, e.end))}</time>
              <h3>
                <A href={`/evenimente#e${e.id}`}>{keep(e.title)}</A>
              </h3>
              <Facts e={e} />
            </div>
          </li>
        ))}
      </ol>
    </>
  )
}

const Row: React.FC<{ e: EventDoc }> = ({ e }) => (
  <li className="event" id={`e${e.id}`}>
    {e.image ? <Picture image={e.image} alt="" sizes="9rem" /> : <span />}
    <div>
      <time dateTime={e.start}>{keep(e.days ?? formatRange(e.start, e.end))}</time>
      <h3>{keep(e.title)}</h3>
      <Facts e={e} />
      <p>
        <Inline text={e.summary} />
      </p>
      <p className="note">
        <A href={e.source}>
          Anunțul pe site-ul oficial<span className="sr-only">: {e.title}</span>
        </A>
      </p>
    </div>
  </li>
)

export const EventList: React.FC<{ events: EventDoc[]; checked: string }> = ({ events, checked }) => {
  const [type, setType] = useState<string | null>(null)
  const today = useNow()?.ymd ?? checked
  const types = [...new Set(events.flatMap((e) => e.types))].sort((a, b) => a.localeCompare(b, 'ro'))
  const { next, past } = split(type ? events.filter((e) => e.types.includes(type)) : events, today)
  return (
    <>
      {split(events, today).next.length === 0 && <None checked={checked} />}
      <div className="filters" role="group" aria-label="Tipul evenimentului">
        {[null, ...types].map((t) => (
          <button key={t ?? 'toate'} type="button" aria-pressed={type === t} onClick={() => setType(t)}>
            {t ?? 'Toate'}
          </button>
        ))}
      </div>
      {next.length > 0 && (
        <>
          <h3 className="list-title">Urmează</h3>
          <ol className="events">
            {next.map((e) => (
              <Row key={e.id} e={e} />
            ))}
          </ol>
        </>
      )}
      {past.length > 0 && (
        <>
          <h3 className="list-title">Au avut loc</h3>
          <ol className="events">
            {past.map((e) => (
              <Row key={e.id} e={e} />
            ))}
          </ol>
        </>
      )}
    </>
  )
}

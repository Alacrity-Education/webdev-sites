import React from 'react'
import { getEvents } from './content'
import type { EventItem } from './types'
import { A, keep } from './ui'

const DATE = new Intl.DateTimeFormat('ro-RO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const dateOf = (iso: string) => DATE.format(new Date(`${iso}T00:00:00Z`))

/** One row: date and hour, the show, the village and the host. `without` leaves out what the page already says. */
const Row: React.FC<{ e: EventItem; without?: 'show' }> = ({ e, without }) => (
  <li className="event">
    <p className="when">
      <time dateTime={e.date}>{keep(dateOf(e.date))}</time>, {e.time}
    </p>
    <div>
      <p className="where">
        <strong>{keep(e.place)}</strong>
        {e.county && e.county !== e.place && `, ${e.county}`}
      </p>
      {e.venue && <p>{keep(e.venue)}</p>}
    </div>
    <p className="what">
      {without !== 'show' && (e.show ? <A href={`/spectacole/${e.show}`}>{keep(e.title)}</A> : keep(e.title))}
      {e.premiere && <span className="flag">Premieră</span>}
      {e.facebook && (
        <span className="fb">
          <A href={e.facebook}>
            Facebook<span className="sr-only">: {`${e.title}, ${e.place}, ${dateOf(e.date)}`}</span>
          </A>
        </span>
      )}
    </p>
  </li>
)

export async function Events({ show, project, note }: { show?: string; project?: string; note?: string }) {
  let items = (await getEvents()).filter((e) => (show ? e.show === show : e.project === project))
  if (!items.length) throw new Error(`events: none for "${show ?? project}"`)
  if (show) items = [...items].reverse()
  const first = items.slice(0, 12)
  const rest = items.slice(12)
  return (
    <>
      <ol className="events">
        {first.map((e, i) => (
          <Row key={i} e={e} without={show ? 'show' : undefined} />
        ))}
      </ol>
      {rest.length > 0 && (
        <details className="more">
          <summary>
            {rest.length === 1 ? 'Încă o reprezentație' : `Încă ${rest.length}${rest.length > 19 ? ' de' : ''} reprezentații`}
          </summary>
          <ol className="events">
            {rest.map((e, i) => (
              <Row key={i} e={e} without={show ? 'show' : undefined} />
            ))}
          </ol>
        </details>
      )}
      {note && <p className="note">{note}</p>}
    </>
  )
}

/** All dated performances, newest year first; the newest year is open. */
export async function Calendar() {
  const items = [...(await getEvents())].reverse()
  const years = [...new Set(items.map((e) => e.date.slice(0, 4)))]
  return (
    <div className="years">
      {years.map((y, i) => {
        const list = items.filter((e) => e.date.startsWith(y))
        return (
          <details key={y} id={`anul-${y}`} open={i === 0}>
            <summary>
              <h3>{y}</h3>
              <span>
                {list.length}
                {list.length > 19 ? ' de' : ''} date în program
              </span>
            </summary>
            <ol className="events">
              {list.map((e, j) => (
                <Row key={j} e={e} />
              ))}
            </ol>
          </details>
        )
      })}
    </div>
  )
}

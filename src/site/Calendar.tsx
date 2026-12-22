'use client'
import React from 'react'
import { formatDate, monthName } from './dates'
import type { EventDoc } from './types'
import { Inline, keep } from './ui'
import { useNow } from './useNow'

const Row: React.FC<{ e: EventDoc }> = ({ e }) => (
  <li className="event">
    <p className="when">{keep(e.when)}</p>
    <div>
      <h4>{keep(e.title)}</h4>
      {(e.place || e.edition) && <p className="place">{keep([e.place, e.edition].filter(Boolean).join('. '))}</p>}
      {e.text && (
        <p>
          <Inline text={e.text} />
        </p>
      )}
      {e.organiser && <p className="note">Organizator: {keep(e.organiser)}</p>}
    </div>
  </li>
)

const byMonth = (events: EventDoc[]) =>
  events.reduce<{ month: string; items: EventDoc[] }[]>((all, e) => {
    const month = e.start.slice(0, 7)
    const last = all[all.length - 1]
    if (last?.month === month) last.items.push(e)
    else all.push({ month, items: [e] })
    return all
  }, [])

/** The calendar splits itself by today's date in Romania; `checked` stands in until the browser knows it. */
export const Calendar: React.FC<{ events: EventDoc[]; checked: string; short?: boolean }> = ({ events, checked, short }) => {
  const today = useNow()?.ymd ?? checked
  const allYear = (e: EventDoc) => e.end.slice(5) === '12-31' && e.start.slice(5) === '01-01'
  const next = events.filter((e) => e.end >= today && !allYear(e))
  const past = byMonth(events.filter((e) => e.end < today && !allYear(e)))
  const year = events.filter((e) => allYear(e) && e.end >= today)
  return (
    <>
      {next.length > 0 ? (
        <>
          {!short && <h3 className="list-title">În program acum și în perioada următoare</h3>}
          <ol className="events">
            {(short ? next.slice(0, 4) : next).map((e) => (
              <Row key={e.id} e={e} />
            ))}
          </ol>
        </>
      ) : null}
      {(!short || next.length === 0) && (
        <p className="todo">
          <strong>De completat de instituție:</strong> zilele și orele manifestărilor din decembrie și calendarul pe 2027.
          Nu erau publicate pe {formatDate(checked)}.
        </p>
      )}
      {!short && (
        <>
          {year.length > 0 && (
            <>
              <h3 className="list-title">Pe tot parcursul anului</h3>
              <ol className="events">
                {year.map((e) => (
                  <Row key={e.id} e={e} />
                ))}
              </ol>
            </>
          )}
          <h3 className="list-title" id="trecute">
            Manifestări încheiate, după calendar
          </h3>
          <div className="months">
            {past.map((m) => (
              <details key={m.month}>
                <summary>
                  {monthName(`${m.month}-01`)} {m.month.slice(0, 4)}
                  <span className="note">
                    {m.items.length} {m.items.length === 1 ? 'manifestare' : 'manifestări'}
                  </span>
                </summary>
                <ol className="events">
                  {m.items.map((e) => (
                    <Row key={e.id} e={e} />
                  ))}
                </ol>
              </details>
            ))}
          </div>
        </>
      )}
    </>
  )
}

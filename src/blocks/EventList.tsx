'use client'
import React from 'react'
import { A, joined, Md } from '@/components/Md'
import type { Event } from '@/types'
import { formatDate, formatRange } from '@/utilities/dates'
import { useNow } from '@/utilities/useNow'

/** Sorted in the browser, so an event moves to the past ones on the day after it ends.
 *  Before that, the page shows the state of the day the facts were checked. */
export const EventList: React.FC<{ events: Event[]; show: 'next' | 'past'; limit?: number; checked: string; heading: 'h2' | 'h3' }> = ({
  events,
  show,
  limit,
  checked,
  heading: H,
}) => {
  const today = useNow()?.ymd ?? checked
  const list = events
    .filter((e) => (show === 'next' ? e.end >= today : e.end < today))
    .sort((a, b) =>
      show === 'next'
        ? Number(a.start <= today) - Number(b.start <= today) || a.start.localeCompare(b.start)
        : b.start.localeCompare(a.start),
    )
    .slice(0, limit)
  if (!list.length) return <p>Nicio manifestare anunțată. Verificat la {formatDate(checked)}.</p>
  return (
    <ol className="entries events">
      {list.map((e) => (
        <li key={e.id}>
          <div className="entry-date">
            <strong>{joined(e.when ?? formatRange(e.start, e.end))}</strong>
            {show === 'next' && e.start <= today && <span className="tag">În desfășurare</span>}
          </div>
          <div>
            <H>
              <A href={e.href}>{joined(e.title)}</A>
            </H>
            {(e.place || e.credits) && <p className="entry-meta">{joined([e.place, e.credits].filter(Boolean).join(' · '))}</p>}
            {show === 'next' && e.text && (
              <p>
                <Md>{e.text}</Md>
              </p>
            )}
            {show === 'next' && e.links && (
              <ul className="entry-links">
                {e.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}

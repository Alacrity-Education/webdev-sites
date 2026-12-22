'use client'

import React from 'react'

import { formatRange } from './dates'
import { useNow } from './useNow'

/** Shows `before` up to and including the day `until`, then `after`. The built
 *  page carries `before`. */
export const Until: React.FC<{
  until: string
  before: React.ReactNode
  after: React.ReactNode
}> = ({ until, before, after }) => {
  const now = useNow()
  return <>{now && now.ymd > until ? after : before}</>
}

export type Activity = {
  title: string
  start: string
  end?: string
  branch: string
  note?: string
  href: string
}

/** Announced activities; each one disappears by itself after its last day. */
export const Activities: React.FC<{ items: Activity[]; checked: string }> = ({ items, checked }) => {
  const now = useNow()
  const next = now ? items.filter((a) => (a.end ?? a.start) >= now.ymd) : items
  if (!next.length)
    return (
      <p>
        Activitățile verificate la {checked} au trecut. Programul la zi este pe paginile filialelor.
      </p>
    )
  return (
    <ul className="rows">
      {next.map((a) => (
        <li key={a.title + a.start}>
          <span className="rows-date">{formatRange(a.start, a.end)}</span>
          <span>
            <a href={a.href} rel="noopener">
              {a.title}
              <span aria-hidden="true" className="ext">
                ↗
              </span>
              <span className="sr-only"> (pe alt site)</span>
            </a>
            <small>
              {a.branch}
              {a.note ? `. ${a.note}` : ''}
            </small>
          </span>
        </li>
      ))}
    </ul>
  )
}

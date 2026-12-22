import React from 'react'
import { DAYS, formatDate, weekday } from './dates'
import { OFFICIAL } from './nav'
import { Ext } from './parts'

/** date (YYYY-MM-DD, or '' when not published), title, details, page on the official site or on this one */
export type FestRow = [date: string, title: string, details: string, href: string]

export const FestList = ({ rows }: { rows: FestRow[] }) => (
  <ol className="fest">
    {rows.map(([date, title, details, href]) => (
      <li key={title}>
        <p className="when">{date ? `${DAYS[weekday(date)]}, ${formatDate(date)}` : 'data nu este publicată'}</p>
        <div>
          <h3>{href.startsWith('/') ? <a href={href}>{title}</a> : <Ext href={`${OFFICIAL}/event/${href}/`}>{title}</Ext>}</h3>
          {details && <p>{details}</p>}
        </div>
      </li>
    ))}
  </ol>
)

'use client'

import React from 'react'
import { DAYS, type Hours, openStatus, todayInWeek } from './dates'
import { useNow } from './useNow'

type Week = Hours['week']
const hours = (week: Week): Hours => ({ week, special: { periods: [] } })

/** "Deschis acum, până la 17:45". The same line height before the time is known, so nothing moves. */
export function OpenNow({ week }: { week: Week }) {
  const now = useNow()
  const s = now && openStatus(now, hours(week))
  return (
    <p className={`open-now${s?.open ? ' is-open' : ''}`}>
      {s ? (
        <>
          <strong>{s.label}</strong>
          {s.detail && `, ${s.detail}`}
        </>
      ) : (
        '\u00a0'
      )}
    </p>
  )
}

/** The published week, with today marked. */
export function WeekTable({ week }: { week: Week }) {
  const now = useNow()
  const today = now && todayInWeek(now, hours(week))
  return (
    <table className="week">
      <caption className="sr">Programul magazinului pe zile</caption>
      <tbody>
        {week.map((d, i) => {
          const at = today?.row === i
          return (
            <tr className={at && today.usual ? 'today' : undefined} key={DAYS[i]}>
              <th scope="row">
                {DAYS[i]![0]!.toUpperCase() + DAYS[i]!.slice(1)}
                {at && <span> ({today.note})</span>}
              </th>
              <td>{d ? d.join('–') : 'închis'}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

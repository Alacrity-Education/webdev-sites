'use client'
import React from 'react'
import { openStatus, todayInWeek, weekday, type Hours as H } from '@/site/dates'
import { useNow } from '@/site/useNow'

/** Whether the station is open now. On Sundays, and when the next opening is not today or tomorrow, it names no opening day.
 *  Empty until the page runs in the browser. */
export function Status({ hours }: { hours: H }) {
  const now = useNow()
  const s = now && (weekday(now.ymd) === 6 ? { open: false, label: 'Duminică', detail: 'sunați înainte' } : openStatus(now, hours))
  const detail = s && !/^deschidem (?!azi|mâine)/.test(s.detail) ? s.detail : ''
  return (
    <p className="status" data-open={s?.open || undefined}>
      {s ? (
        <>
          <strong>{s.label}</strong>
          {detail && <>, {detail.replace(/la (?=\d)/, 'la\u00a0')}</>}
        </>
      ) : (
        <>&nbsp;</>
      )}
    </p>
  )
}

/** The two published rows, with today's marked. On a legal holiday it asks to phone first,
 *  unless `Status` stands under it and says so. */
export function Week({ hours, name, withStatus }: { hours: H; name: string; withStatus?: boolean }) {
  const now = useNow()
  const today = now && todayInWeek(now, hours)
  const row = today ? Math.max(0, today.row - 4) : -1
  return (
    <table className="week">
      <caption className="sr">Program, {name}</caption>
      <thead className="sr">
        <tr>
          <th scope="col">Ziua</th>
          <th scope="col">Orele</th>
        </tr>
      </thead>
      <tbody>
        {['Luni–vineri', 'Sâmbătă'].map((day, i) => (
          <tr data-today={(i === row && today?.usual) || undefined} key={day}>
            <th scope="row">
              <span className="nb">{day}</span>
              {i === row && (today?.usual || !withStatus) && <span className="today">, {today?.note}</span>}
            </th>
            <td className="nb">{hours.week[i + 4]?.join('–')}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

'use client'

import type { ReactNode } from 'react'

import { DAYS, dayNumber, formatDate, hoursOn, isHoliday, monthName, openStatus, weekday, type Hours } from '@/site/dates'
import { useNow } from '@/site/useNow'

const short = (t: string) => t.replace(/^0/, '')

/**
 * Starea de azi. După 10 ianuarie 2027 muzeul nu are publicat încă un program de
 * zile libere legale, așa că în acele zile textul trimite la telefon.
 */
export function Today({ hours }: { hours: Hours }) {
  const now = useNow()
  if (!now) return <p className="today">Marți–duminică, 9:00–17:00. Luni închis.</p>
  const special = hours.special.periods.some((p) => p.from <= now.ymd && now.ymd <= p.to)
  if (isHoliday(now.ymd) && !special)
    return <p className="today"><strong>Azi este zi liberă legală.</strong> Sunați înainte de vizită.</p>
  const s = openStatus(now, hours)
  const today = hoursOn(now.ymd, hours)
  return (
    <p className="today">
      <strong>{s.label}</strong>, {s.detail.replace(/\b0(\d:)/, '$1')}.{today && now.minutes < minutes(last(today[1])) && ` Ultima intrare azi: ${last(today[1])}.`}
    </p>
  )
}
const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))
const last = (close: string) => `${Number(close.slice(0, 2)) - 1}:30`

/** Zilele cu program special care nu au trecut; dispare după ultima. */
export function SpecialHours({ hours, until, children }: { hours: Hours; until: string; children?: ReactNode }) {
  const now = useNow()
  if (now && now.ymd > until) return null
  const rows = hours.special.periods.filter((p) => !now || p.to >= now.ymd)
  return (
    <div className="special">
      <h3>Program de sărbători, 24 decembrie 2026 – 10 ianuarie 2027</h3>
      <table>
        <tbody>
          {rows.map((p) => (
            <tr key={p.from} data-closed={!p.hours || undefined} data-now={(now && p.from <= now.ymd && now.ymd <= p.to) || undefined}>
              <th scope="row">{p.from === p.to ? `${DAYS[weekday(p.from)]}, ${dayNumber(p.from)} ${monthName(p.from)}` : `${dayNumber(p.from)}\u2060–\u2060${formatDate(p.to).replace(/ \d{4}$/, '')}`}</th>
              <td>{p.hours ? `${short(p.hours[0])}\u2060–\u2060${short(p.hours[1])}` : 'închis'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {children}
    </div>
  )
}

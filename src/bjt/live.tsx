'use client'

import React, { useSyncExternalStore } from 'react'
import type { Hours } from './types'

/** Today in Tulcea as YYYY-MM-DD, or null while rendering on the server: the
 *  pages are built once and read for months, so nothing date-dependent may be
 *  baked into the HTML. */
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format()
const never = () => () => {}
const useToday = () => useSyncExternalStore(never, today, () => null)

export const EventStatus: React.FC<{ start: string; end?: string; openEnd?: boolean }> = ({
  start,
  end,
  openEnd,
}) => {
  const now = useToday()
  if (!now) return null
  const [state, label] =
    now < start
      ? ['next', 'Urmează']
      : openEnd
        ? ['open', 'Data închiderii neanunțată']
        : now <= (end ?? start)
          ? ['now', end ? 'În desfășurare' : 'Astăzi']
          : ['past', 'Încheiat']
  return <span className={`status status-${state}`}>{label}</span>
}

/** Legal holidays (Labour Code, art. 139), as MM-DD. Easter and Pentecost follow
 *  the Orthodox date (Meeus, Julian calendar + 13 days, valid until 2099). */
const FIXED = '01-01 01-02 01-06 01-07 01-24 05-01 06-01 08-15 11-30 12-01 12-25 12-26'.split(' ')
export const isHoliday = (iso: string) => {
  if (FIXED.includes(iso.slice(5))) return true
  const y = +iso.slice(0, 4)
  const d = (19 * (y % 19) + 15) % 30
  const e = (2 * (y % 4) + 4 * (y % 7) - d + 34) % 7
  const easter = Date.UTC(y, 2, 22 + d + e + 13)
  // Good Friday, Easter Sunday and Monday, Pentecost Sunday and Monday
  return [-2, 0, 1, 49, 50].includes((Date.parse(iso) - easter) / 864e5)
}

/** The usual timetable, with today's line written out. It never claims "open
 *  now": the library does not publish its public-holiday timetable. */
export const Today: React.FC<{ main: Hours; late: Hours }> = ({ main, late }) => {
  const now = useToday()
  const date = now ? new Date(`${now}T12:00:00Z`) : null
  const day = date?.getUTCDay()
  const label = date
    ? new Intl.DateTimeFormat('ro-RO', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        timeZone: 'UTC',
      }).format(date)
    : null
  const holiday = now ? isHoliday(now) : false
  const none = day === 0 || day === 6 || holiday
  return (
    <div className="today">
      <p className="today-now">
        <span>
          {!label
            ? 'Program obișnuit, luni–joi'
            : holiday
              ? `Azi, ${label}, sărbătoare legală`
              : `Program obișnuit azi, ${label}`}
        </span>
        {none ? (
          <strong className="closed">Fără program afișat</strong>
        ) : (
          <strong>{day === 5 ? main.vi : main.luJo}</strong>
        )}
      </p>
      <table>
        <caption className="sr-only">Programul obișnuit cu publicul</caption>
        <thead>
          <tr>
            <td />
            <th scope="col">Luni–joi</th>
            <th scope="col">Vineri</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Împrumut, lectură, copii, Ludotecă</th>
            <td>{main.luJo}</td>
            <td>{main.vi}</td>
          </tr>
          <tr>
            <th scope="row">Mediatecă, limbi străine, colecții speciale</th>
            <td>{late.luJo}</td>
            <td>{late.vi}</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

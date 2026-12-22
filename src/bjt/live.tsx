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
  const weekend = day === 0 || day === 6
  return (
    <div className="today">
      <p className="today-now">
        <span>{label ? `Program obișnuit azi, ${label}` : 'Program obișnuit, luni–joi'}</span>
        {label && weekend ? (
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

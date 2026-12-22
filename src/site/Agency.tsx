'use client'
import React from 'react'
import { AGENCY } from './nav'
import { addDays, DAYS, isHoliday, weekday } from './dates'
import { useNow } from './useNow'

/** The ticket office, Monday first, as on the theatre's contact page. */
const WEEK: [string, string][][] = [
  [],
  [['10:00', '14:00']],
  [['14:00', '18:00']],
  [['11:00', '14:00']],
  [['14:00', '18:00']],
  [['10:00', '13:00'], ['17:30', '19:30']],
  [['10:00', '13:00'], ['17:30', '19:30']],
]
const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))

export function AgencyStatus() {
  const now = useNow()
  if (!now) return null
  // Between Christmas and Epiphany the usual hours may not apply, and none are published.
  const md = now.ymd.slice(5)
  if (md >= '12-24' || md <= '01-07')
    return <p>Programul agenției între Crăciun și Bobotează nu este publicat. Sună înainte de a veni.</p>
  if (isHoliday(now.ymd))
    return (
      <p>
        <span className="status" data-over>
          Azi este sărbătoare legală
        </span>{' '}
        Programul de sărbători nu este publicat.
      </p>
    )
  const today = WEEK[weekday(now.ymd)]!
  const open = today.find(([a, b]) => now.minutes >= minutes(a) && now.minutes < minutes(b))
  if (open)
    return (
      <p>
        <span className="status">Deschis acum</span> până la {open[1]}
      </p>
    )
  let when = ''
  const later = today.find(([a]) => now.minutes < minutes(a))
  if (later) when = `azi, la ${later[0]}`
  for (let i = 1; !when && i < 15; i++) {
    const d = addDays(now.ymd, i)
    const h = WEEK[weekday(d)]![0]
    if (h && !isHoliday(d)) when = `${i === 1 ? 'mâine' : DAYS[weekday(d)]}, la ${h[0]}`
  }
  return (
    <p>
      <span className="status" data-over>
        Închis acum
      </span>{' '}
      se deschide {when}
    </p>
  )
}

export const AgencyHours = () => (
  <>
    <table className="hours">
      <tbody>
        {WEEK.map((h, i) => (
          <tr key={i}>
            <th scope="row">{DAYS[i]}</th>
            <td>{h.length ? h.map(([a, b]) => `${a}–${b}`).join(' și ') : 'închis'}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p>
      Telefon: <a href={AGENCY.href}>{AGENCY.label}</a>, doar în timpul programului.
    </p>
  </>
)

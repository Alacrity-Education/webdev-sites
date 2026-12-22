'use client'

import React from 'react'

import { addDays, DAYS, dayNumber, hoursOn, isHoliday, monthName, weekday, type Now } from './dates'
import { clock, weekLines } from './hours'
import type { SectionHours } from './types'
import { A } from './ui'
import { useNow } from './useNow'

/* The pages are built once and read for months, so "open now" is worked out here,
   in the browser, in Romanian time. */

const minutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3))
const dayName = (ymd: string) => `${DAYS[weekday(ymd)]}, ${dayNumber(ymd)} ${monthName(ymd)}`

type Status = { open: boolean; label: string; detail: string }

/** The library has not published its hours for public holidays, so on such a day the
 *  usual ones are not promised, and the next opening is looked for after it. */
const statusFor = (now: Now, h: SectionHours): Status => {
  const hours = { week: h.week, special: { periods: h.periods } }
  const announced = (ymd: string) => h.periods.some((p) => p.from <= ymd && ymd <= p.to)
  const unknown = (ymd: string) => isHoliday(ymd) && !announced(ymd)

  const today = hoursOn(now.ymd, hours)
  if (unknown(now.ymd))
    return { open: false, label: 'Sărbătoare legală', detail: 'Programul de astăzi nu este publicat.' }
  if (today && now.minutes >= minutes(today[0]) && now.minutes < minutes(today[1]))
    return { open: true, label: 'Deschis acum', detail: `Astăzi, până la ${clock(today[1])}.` }
  if (today && now.minutes < minutes(today[0]))
    return { open: false, label: 'Închis acum', detail: `Se deschide astăzi la ${clock(today[0])}.` }

  let skipped = false
  for (let i = 1; i <= 21; i++) {
    const ymd = addDays(now.ymd, i)
    const next = hoursOn(ymd, hours)
    if (!next) continue
    if (unknown(ymd)) {
      skipped = true
      continue
    }
    const at = clock(next[0])
    if (skipped)
      return { open: false, label: 'Închis acum', detail: `Prima zi cu program obișnuit: ${dayName(ymd)}, de la ${at}.` }
    return { open: false, label: 'Închis acum', detail: `Se deschide ${i === 1 ? 'mâine' : dayName(ymd)}, la ${at}.` }
  }
  return { open: false, label: 'Închis acum', detail: '' }
}

/** The users' regulation, which gives other hours than the contact page. */
const RULES = 'https://www.bjgiurgiu.ro/wp-content/uploads/2025/02/Regulament-Utilizatori-2025.pdf'

export const OpenNow: React.FC<{ hours: SectionHours }> = ({ hours }) => {
  const now = useNow()
  const s = now && statusFor(now, hours)
  return (
    <div className="open-now">
      {s ? (
        <p>
          <strong className={s.open ? 'is-open' : ''}>{s.label}.</strong> {s.detail}
        </p>
      ) : null}
      <ul className="week">
        {weekLines(hours.week).map((l) => (
          <li key={l.days}>
            <span>{l.days}</span> <strong>{l.hours}</strong>
          </li>
        ))}
      </ul>
      <p className="hours-source">
        Program din <A href="https://www.bjgiurgiu.ro/contact/">pagina oficială de contact</A>, actualizată la
        27{'\u00a0'}noiembrie 2026. <A href={RULES}>Regulamentul din februarie 2025</A> scrie 8:00–{'\u2060'}18:00. De
        confirmat de bibliotecă.
      </p>
    </div>
  )
}

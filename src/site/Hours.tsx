'use client'

import React, { useEffect, useState } from 'react'

export const SEASONS = [
  { months: 'aprilie–septembrie', hours: '10–18', from: 4, to: 9 },
  { months: 'octombrie–martie', hours: '9–17', from: 10, to: 3 },
] as const

/** Orarul rețelei pe cele două sezoane; după încărcare marchează sezonul în curs. */
export const Hours: React.FC<{ big?: boolean }> = ({ big }) => {
  const [month, setMonth] = useState<number | null>(null)
  useEffect(() => setMonth(new Date().getMonth() + 1), [])
  const summer = month !== null && month >= 4 && month <= 9

  return (
    <ul className={big ? 'hours hours-big' : 'hours'}>
      {SEASONS.map((s, i) => {
        const now = month !== null && (i === 0) === summer
        return (
          <li key={s.months} className={now ? 'is-now' : undefined}>
            <span className="hours-h">{s.hours}</span>
            <span className="hours-m">
              {s.months}
              {now && <em>sezonul de acum</em>}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

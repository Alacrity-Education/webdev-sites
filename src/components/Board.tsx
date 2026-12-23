'use client'
import { useState } from 'react'

import { DAY_KEYS, DAY_NAMES, routes, timesFrom, type DayKey } from '@content/routes'
import { todayOf } from '@/site/today'
import { useNow } from '@/site/useNow'

const HOME = 'Satu Mare'

/** Every published time, by day. `both` adds the switch for the way back to Satu Mare. */
export function Board({ both }: { both?: boolean }) {
  const today = todayOf(useNow())
  const [picked, setPicked] = useState<DayKey | null>(null)
  const [back, setBack] = useState(false)
  const day = picked ?? today?.day ?? 'lv'
  const lines = routes.flatMap((r) =>
    back
      ? r.towns.filter((t) => t !== HOME).map((t) => ({ r, town: t, label: t }))
      : [{ r, town: HOME, label: r.to }],
  )
  return (
    <div className="board">
      <div className="picks">
        {both && (
          <div role="group" aria-label="Sensul">
            <button type="button" aria-pressed={!back} onClick={() => setBack(false)}>Din Satu Mare</button>
            <button type="button" aria-pressed={back} onClick={() => setBack(true)}>Spre Satu Mare</button>
          </div>
        )}
        <div role="group" aria-label="Ziua">
          {DAY_KEYS.map((k) => (
            <button key={k} type="button" aria-pressed={day === k} onClick={() => setPicked(k)}>{DAY_NAMES[k]}</button>
          ))}
        </div>
      </div>
      <ul className="lines">
        {lines.map(({ r, town, label }) => {
          const times = timesFrom(r, town, day)
          return (
            <li key={r.slug + town}>
              <div className="line-name">
                <a href={`/program-transport/${r.slug}`}>{back && <span className="sr">Din </span>}{label}</a>
                {times.length > 0 && <span>orar din {r.year}</span>}
                {!back && r.short && times.length > 0 && <span>{r.short}</span>}
                {r.school && times.length > 0 && <span>circulă în timpul școlii</span>}
              </div>
              {times.length ? (
                <ul className="times" aria-label={`Ore din ${town}`}>
                  {times.map((t) => <li key={t}>{t}</li>)}
                </ul>
              ) : (
                <p className="none">Pentru {DAY_NAMES[day].toLowerCase()}, întrebați la telefon</p>
              )}
            </li>
          )
        })}
      </ul>
      {today?.holiday && <p className="legend">Azi este sărbătoare legală: sunați înainte de drum.</p>}
    </div>
  )
}

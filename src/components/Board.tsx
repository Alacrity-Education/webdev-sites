'use client'
import { useState } from 'react'

import { DAY_KEYS, DAY_NAMES, routes, timesFrom, type DayKey } from '@content/routes'
import { nextOf, todayOf } from '@/site/today'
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
  const marked = lines.some(({ r, town }) => nextOf(timesFrom(r, town, day), today, day, r.school))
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
          const next = nextOf(times, today, day, r.school)
          return (
            <li key={r.slug + town}>
              <div className="line-name">
                <a href={`/program-transport/${r.slug}`}>{back && <span className="sr">Din </span>}{label}</a>
                {!back && r.short && times.length > 0 && <span>{r.short}</span>}
                {r.school && times.length > 0 && <span>circulă în timpul școlii</span>}
              </div>
              {times.length ? (
                <ul className="times" aria-label={`Ore din ${town}`}>
                  {times.map((t) => (
                    <li key={t} data-next={t === next || undefined}>{t}{t === next && <span className="sr"> (următoarea)</span>}</li>
                  ))}
                </ul>
              ) : (
                <p className="none">Orar nepublicat pentru {DAY_NAMES[day].toLowerCase()}</p>
              )}
            </li>
          )
        })}
      </ul>
      {marked && <p className="legend"><span aria-hidden="true" /> următoarea oră din program, azi; confirmați la telefon</p>}
      {today?.holiday && <p className="legend">Azi este sărbătoare legală. Programul de sărbători nu este publicat: sunați înainte.</p>}
    </div>
  )
}

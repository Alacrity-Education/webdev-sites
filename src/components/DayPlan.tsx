'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import { capital, type Day, DAYS, span } from '@/utilities/hours'
import { Cas } from './Hours'

export type PlanRow = { name: string; what: string; href?: string; lab?: boolean; days: Day[] }
const FROM = 6
const TO = 22
const TICKS = [6, 10, 14, 18, 22]

/** Who consults on a chosen day, on a line from 6:00 to 22:00. The visitor chooses the day; none is marked as today. */
export const DayPlan: React.FC<{ rows: PlanRow[] }> = ({ rows }) => {
  const [day, setDay] = useState(0)
  const shown = rows.filter((r) => r.days[day])
  return (
    <div className="plan">
      <fieldset className="chips">
        <legend className="sr">Alegeți ziua</legend>
        {DAYS.map((d, i) => (
          <label className="chip" key={d}>
            <input checked={day === i} name="zi" onChange={() => setDay(i)} type="radio" value={d} />
            {capital(d)}
          </label>
        ))}
      </fieldset>
      <div aria-hidden="true" className="plan-axis">
        <span />
        <span className="plan-ticks">
          {TICKS.map((h) => (
            <span key={h} style={{ left: `${((h - FROM) / (TO - FROM)) * 100}%` }}>
              {h}:00
            </span>
          ))}
        </span>
        <span />
      </div>
      <ul aria-label={`Program ${DAYS[day]}`} className="plan-rows">
        {shown.map((r) => {
          const d = r.days[day]!
          return (
            <li key={r.name} data-lab={r.lab || undefined}>
              <span className="plan-who">
                <strong>{r.href ? <Link href={r.href}>{r.name}</Link> : r.name}</strong>
                <span>{r.what}</span>
              </span>
              <span aria-hidden="true" className="plan-line">
                {d.t.map((t) => (
                  <span key={t} style={span(t, FROM, TO)} />
                ))}
              </span>
              <span className="plan-time">
                {d.t.map((t) => (
                  <span className="time" key={t}>
                    {t}
                  </span>
                ))}
                {d.cas && <Cas />}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

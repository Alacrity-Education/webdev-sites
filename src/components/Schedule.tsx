'use client'
import React, { useState } from 'react'
import { DAYS } from '@/hours/dates'
import { daysText } from '@/utilities/days'
import type { Doctor, Specialty } from '@/types'

const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1)

const Hours: React.FC<{ doctor: Doctor; day: number | null }> = ({ doctor, day }) => {
  const hours = doctor.hours.filter((h) => day === null || h.days.includes(day))
  if (!hours.length) return <span className="none">Sunați pentru program</span>
  return hours.map((h) => (
    <span className="line" key={h.from}>
      {day === null && <>{capital(daysText(h.days))} </>}
      <strong>
        {h.from}–{h.to}
      </strong>
    </span>
  ))
}

/** Specialties with doctors and hours, as published; the buttons keep one day of the week. */
export const Schedule: React.FC<{ items: Specialty[] }> = ({ items }) => {
  const [day, setDay] = useState<number | null>(null)
  const used = DAYS.map((_, i) => i).filter((i) => items.some((s) => s.doctors.some((d) => d.hours.some((h) => h.days.includes(i)))))
  const shown = items
    .map((s) => ({ ...s, doctors: day === null ? s.doctors : s.doctors.filter((d) => d.hours.some((h) => h.days.includes(day))) }))
    .filter((s) => s.doctors.length)
  return (
    <>
      <form className="search" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend>Ziua</legend>
          {[null, ...used].map((d) => (
            <label className="chip" key={String(d)}>
              <input checked={day === d} name="zi" onChange={() => setDay(d)} type="radio" value={d ?? ''} />
              {d === null ? 'Toate zilele' : capital(DAYS[d]!)}
            </label>
          ))}
        </fieldset>
      </form>
      <dl aria-live="polite" className="schedule">
        {shown.map((s) => (
          <div key={s.name}>
            <dt>{s.name}</dt>
            {s.doctors.map((d) => (
              <dd key={d.name}>
                <span>{d.name}</span>
                <span>
                  <Hours day={day} doctor={d} />
                </span>
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </>
  )
}

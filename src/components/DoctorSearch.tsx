'use client'
import React, { useState } from 'react'
import { DAYS } from '@/hours/dates'
import type { Doctor } from '@/types'
import { fold } from '@/utilities/days'
import { DoctorRow } from './DoctorRow'

const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1)
const minutes = (t: string) => Number(t.split(':')[0]) * 60 + Number(t.split(':')[1])

/** Every doctor, by name; a word and a day of the week narrow the list. With a day, the earliest comes first. */
export const DoctorSearch: React.FC<{ doctors: (Doctor & { words: string })[] }> = ({ doctors }) => {
  const [q, setQ] = useState('')
  const [day, setDay] = useState<number | null>(null)
  const words = fold(q).split(/\s+/).filter(Boolean)
  const start = (d: Doctor) => Math.min(...d.hours.filter((h) => h.days.includes(day!)).map((h) => minutes(h.from)))
  const shown = doctors.filter((d) => words.every((w) => fold(d.words).includes(w)) && (day === null || d.hours.some((h) => h.days.includes(day))))
  if (day !== null) shown.sort((a, b) => start(a) - start(b))
  const n = shown.length
  return (
    <>
      <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="medic">Nume sau specialitate</label>
        <input id="medic" onChange={(e) => setQ(e.target.value)} placeholder="de exemplu ecografie" type="search" value={q} />
        <fieldset>
          <legend>Ziua</legend>
          {[null, 0, 1, 2, 3, 4].map((d) => (
            <label className="chip" key={String(d)}>
              <input checked={day === d} name="zi" onChange={() => setDay(d)} type="radio" value={d ?? ''} />
              {d === null ? 'Toate' : capital(DAYS[d]!)}
            </label>
          ))}
        </fieldset>
      </form>
      <p aria-live="polite" className="result-count">
        {n ? `${n === 1 ? '1 medic' : `${n} ${n > 19 ? 'de ' : ''}medici`}${day === null ? '' : `, ${DAYS[day]}`}` : 'Niciun medic găsit. Încercați alt cuvânt sau altă zi.'}
      </p>
      <ul className="doctors">
        {shown.map((d) => (
          <DoctorRow day={day} doctor={d} key={d.id} />
        ))}
      </ul>
    </>
  )
}

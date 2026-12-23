'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import { DAYS } from '@/hours/dates'
import type { Doctor } from '@/types'
import { capital, count, fold } from '@/utilities/text'
import { DoctorHours } from './DoctorHours'

export type Row = { specialty: string; href: string; words: string; doctor: Doctor }

/** Every doctor with speciality and hours; a word and a day of the week narrow the list. */
export const Schedule: React.FC<{ rows: Row[] }> = ({ rows }) => {
  const [q, setQ] = useState('')
  const [day, setDay] = useState<number | null>(null)
  const words = fold(q).split(/\s+/).filter(Boolean)
  const shown = rows.filter((r) => words.every((w) => fold(r.words).includes(w)) && (day === null || r.doctor.hours.some((h) => h.days.includes(day))))
  return (
    <>
      <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="medic">Specialitate sau numele medicului</label>
        <input id="medic" onChange={(e) => setQ(e.target.value)} placeholder="de exemplu cardiologie" type="search" value={q} />
        <fieldset>
          <legend>Ziua</legend>
          {[null, 0, 1, 2, 3, 4, 5].map((d) => (
            <label className="chip" key={String(d)}>
              <input checked={day === d} name="zi" onChange={() => setDay(d)} type="radio" value={d ?? ''} />
              {d === null ? 'Toate' : capital(DAYS[d]!)}
            </label>
          ))}
        </fieldset>
      </form>
      <p aria-live="polite" className="result-count">
        {shown.length ? count(shown.length, 'medic sau cabinet', 'medici și cabinete') + (day === null ? '' : `, ${DAYS[day]}`) : 'Niciun rezultat. Încercați alt cuvânt sau altă zi. Programul laboratorului și al farmaciei este mai jos pe pagină.'}
      </p>
      <ul className="schedule">
        {shown.map((r) => (
          <li key={r.specialty + r.doctor.name}>
            <Link href={r.href}>{r.specialty}</Link>
            <span>
              {r.doctor.name && <strong>{r.doctor.name}</strong>}
              {r.doctor.title && <span className="line muted">{r.doctor.title}</span>}
            </span>
            <DoctorHours day={day} doctor={r.doctor} />
          </li>
        ))}
      </ul>
    </>
  )
}

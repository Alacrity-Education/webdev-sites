'use client'
import React, { useEffect, useState } from 'react'
import type { Cabinet } from '@/types'

const DAYS = ['Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri']

const DayButtons: React.FC<{ day: number | null; set: (day: number | null) => void; all?: boolean }> = ({ day, set, all }) => (
  <div aria-label="Alegeți ziua" className="days" role="group">
    {all && (
      <button aria-pressed={day === null} onClick={() => set(null)} type="button">
        Toată săptămâna
      </button>
    )}
    {DAYS.map((d, i) => (
      <button aria-pressed={day === i} key={d} onClick={() => set(i)} type="button">
        {d}
      </button>
    ))}
  </div>
)

/** Who sees patients on the chosen day, earliest first. */
export const DayTable: React.FC<{ cabinets: Cabinet[] }> = ({ cabinets }) => {
  const [day, setDay] = useState(0)
  const rows = cabinets
    .flatMap((c) => c.doctors.map((d) => ({ id: c.id, cabinet: c.name, doctor: d.name, hours: d.week[day] })))
    .filter((r) => r.hours)
    .sort((a, b) => a.hours!.localeCompare(b.hours!) || a.cabinet.localeCompare(b.cabinet, 'ro'))
  return (
    <>
      <DayButtons day={day} set={(d) => setDay(d ?? 0)} />
      <p aria-live="polite" className="sr">
        {DAYS[day]}: {rows.length} medici și specialiști
      </p>
      <ul className="day-list">
        {rows.map((r) => (
          <li key={r.cabinet + r.doctor}>
            <span className="hours">{r.hours}</span>
            <span>
              <a href={`/servicii#${r.id}`}>{r.cabinet}</a>
              <span className="line who">{r.doctor}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  )
}

/** The whole week, one group of rows for each cabinet. On phones each day becomes a line. */
export const WeekTable: React.FC<{ cabinets: Cabinet[] }> = ({ cabinets }) => {
  const [day, setDay] = useState<number | null>(null)
  // A link to one cabinet must find it, whatever day was chosen before.
  useEffect(() => {
    const show = () => setDay(null)
    window.addEventListener('hashchange', show)
    return () => window.removeEventListener('hashchange', show)
  }, [])
  const shown = cabinets.filter((c) => day === null || c.doctors.some((d) => d.week[day]))
  return (
    <>
      <DayButtons all day={day} set={setDay} />
      <table className="week" data-day={day ?? undefined}>
        <caption className="sr">Programul cabinetelor{day === null ? '' : `, ${DAYS[day]!.toLowerCase()}`}</caption>
        <thead>
          <tr>
            <th scope="col">Cabinet</th>
            <th scope="col">Medic sau specialist</th>
            {DAYS.map((d, i) => (day === null || day === i) && <th key={d} scope="col">{d}</th>)}
          </tr>
        </thead>
        {shown.map((c) => {
          const doctors = c.doctors.filter((d) => day === null || d.week[day])
          return (
            <tbody id={c.id} key={c.id}>
              {doctors.map((d, n) => (
                <tr key={d.name}>
                  {n === 0 && (
                    <th rowSpan={doctors.length} scope="rowgroup">
                      {c.name}
                      {c.cas && <span className="cas">CAS</span>}
                    </th>
                  )}
                  <td className="who">{d.name}</td>
                  {d.week.map(
                    (h, i) =>
                      (day === null || day === i) && (
                        <td className={h ? 'hours' : 'none'} data-day={DAYS[i]} key={i}>
                          {h ?? <span className="sr">nu e program publicat</span>}
                        </td>
                      ),
                  )}
                </tr>
              ))}
            </tbody>
          )
        })}
      </table>
    </>
  )
}

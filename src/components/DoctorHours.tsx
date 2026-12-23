import React from 'react'
import type { Doctor } from '@/types'
import { capital, slotRows } from '@/utilities/text'

/** The published hours of one doctor, or what to do when there are none. `day` keeps one day of the week. */
export const DoctorHours: React.FC<{ doctor: Doctor; day?: number | null }> = ({ doctor: d, day = null }) => {
  const rows = slotRows(day === null ? d.hours : d.hours.filter((h) => h.days.includes(day)).map((h) => ({ ...h, days: [day] })))
  return (
    <span className="hours">
      {d.status === 'appointment' && <span className="line">Numai cu programare</span>}
      {!d.status && !d.hours.length && <span className="line">Întrebați la telefon</span>}
      {rows.map((r) => (
        <span className="line" key={r.days}>
          {capital(r.days)}{' '}
          {r.times.map((t, i) => (
            <React.Fragment key={t}>
              {i > 0 && ' și '}
              <b>{t}</b>
            </React.Fragment>
          ))}
        </span>
      ))}
      {(d.status === 'confirm' || d.check) && <span className="line muted">Confirmați ziua la telefon</span>}
    </span>
  )
}

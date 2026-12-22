import React from 'react'
import type { Doctor } from '@/types'
import { daysText } from '@/utilities/days'
import { joined } from './Md'

const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1)
/** One doctor: name, titles, hours. `day` keeps one day of the week. */
export const DoctorRow: React.FC<{ doctor: Doctor; day?: number | null }> = ({ doctor: d, day = null }) => {
  const hours = d.hours.filter((h) => day === null || h.days.includes(day))
  return (
    <li className="doctor">
      <div>
        <strong>{d.name}</strong>
        {d.roles.map((r) => (
          <span className="line role" key={r}>
            {joined(r)}
          </span>
        ))}
      </div>
      <div className="doctor-hours">
        {hours.length ? (
          hours.map((h) => (
            <span className="line" key={`${h.days} ${h.from}`}>
              {day === null && <>{capital(daysText(h.days))} </>}
              <b>
                {h.from}–{'\u2060'}
                {h.to}
              </b>
              {h.label && <small> {h.label}</small>}
            </span>
          ))
        ) : (
          <span className="role">Program nepublicat, sunați</span>
        )}
      </div>
    </li>
  )
}

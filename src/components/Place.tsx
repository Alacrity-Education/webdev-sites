import React from 'react'
import { HolidayNote } from '@/hours/HolidayNote'
import type { Clinic } from '@/types'

export const Address: React.FC<{ address: Clinic['address'] }> = ({ address }) => (
  <address>
    {address.lines.map((l) => (
      <span className="line" key={l}>
        {l.replace(/(Str\.|nr\.) /g, '$1 ')}
      </span>
    ))}
  </address>
)

/** The hours as the centre publishes them, always with the request to phone first. */
export const Hours: React.FC<{ hours: Clinic['hours'] }> = ({ hours }) => (
  <>
    {hours.map((h) => (
      <span className="line" key={h.days}>
        {h.days} <span className="nowrap">{h.time}</span>
      </span>
    ))}
    <small>Confirmați la telefon înainte de a veni.</small>
    <HolidayNote />
  </>
)

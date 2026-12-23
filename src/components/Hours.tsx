import React from 'react'
import { type Hours, weekRows } from '@/hours/dates'

/** The published week, equal days together. `open`: without the days when it is closed. */
export const HoursTable: React.FC<{ hours: Hours; open?: boolean }> = ({ hours, open }) => (
  <dl className="week">
    {weekRows(hours)
      .filter((r) => r.open || !open)
      .map((r) => (
        <div key={r.days}>
          <dt>{r.days}</dt>
          <dd>{r.text}</dd>
        </div>
      ))}
  </dl>
)

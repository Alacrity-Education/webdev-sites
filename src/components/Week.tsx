import React from 'react'
import type { Clinic } from '@/types'
import { joined } from './Md'

const DAYS = ['L', 'Ma', 'Mi', 'J', 'V', 'S']

/** The two dialysis groups alternate through the week; the third row is the practice. The days are also in the label. */
export const Week: React.FC<{ hours: Clinic['hours'] }> = ({ hours }) => (
  <ul className="week">
    {hours.map((h) => (
      <li key={h.label}>
        <span className="week-label">{joined(h.label)}</span>
        <span aria-hidden="true" className="week-days">
          {h.days.map((on, i) => (
            <span data-on={on || undefined} key={DAYS[i]}>
              {DAYS[i]}
            </span>
          ))}
        </span>
        <span className="week-time">
          {h.time.split(/(?<=și) /).map((t, i) => (
            <React.Fragment key={t}>
              {i > 0 && ' '}
              <span className="keep">{t}</span>
            </React.Fragment>
          ))}
        </span>
      </li>
    ))}
  </ul>
)

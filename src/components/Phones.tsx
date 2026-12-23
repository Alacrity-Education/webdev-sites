import React from 'react'
import type { Department } from '@/types'
import { tel } from '@/utilities/phone'
import { joined } from './Md'

/** The firm's phone lines, each with what it is for. */
export const Phones: React.FC<{ departments: Department[]; heading?: 'h2' | 'h3' }> = ({ departments, heading: H = 'h3' }) => (
  <ul className="phones">
    {departments.map((d) => (
      <li key={d.id}>
        <H>{joined(d.title)}</H>
        <div>
          {d.phones.map((p) => (
            <a className="number" href={tel(p)} key={p}>
              {p}
            </a>
          ))}
          {d.note && <p>{joined(d.note)}</p>}
          {d.email && (
            <p>
              <a href={`mailto:${d.email}`}>{d.email}</a>
            </p>
          )}
        </div>
      </li>
    ))}
  </ul>
)

import React from 'react'
import type { Action } from '@/types'

/** Both numbers of the company, one per line. */
export const Phones: React.FC<{ phones: Action[] }> = ({ phones }) => (
  <p className="phones">
    {phones.map((p) => (
      <a href={p.href} key={p.href}>
        {p.label}
      </a>
    ))}
  </p>
)

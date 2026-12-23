import React from 'react'
import type { Action } from '@/types'

/** Links to the sections of a long page. */
export const Jump: React.FC<{ label: string; items: Action[] }> = ({ label, items }) => (
  <nav aria-label={label} className="wrap jump">
    <ul>
      {items.map((i) => (
        <li key={i.href}>
          <a href={i.href}>{i.label}</a>
        </li>
      ))}
    </ul>
  </nav>
)

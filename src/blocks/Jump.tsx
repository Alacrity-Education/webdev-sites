import React from 'react'
import type { Action } from '@/types'

/** The parts of a long page, right under its title. */
export const Jump: React.FC<{ items: Action[] }> = ({ items }) => (
  <nav aria-label="Pe această pagină" className="wrap jump">
    <ul>
      {items.map((i) => (
        <li key={i.href}>
          <a href={i.href}>{i.label}</a>
        </li>
      ))}
    </ul>
  </nav>
)

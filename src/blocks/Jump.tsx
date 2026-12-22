import React from 'react'
import { joined } from '@/components/Md'
import type { Action } from '@/types'

/** Links to the sections of a long page. */
export const Jump: React.FC<{ items: Action[] }> = ({ items }) => (
  <nav aria-label="Pe această pagină" className="wrap jump">
    <ul>
      {items.map((i) => (
        <li key={i.href}>
          <a href={i.href}>{joined(i.label)}</a>
        </li>
      ))}
    </ul>
  </nav>
)

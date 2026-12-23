import React from 'react'
import { A } from '@/components/Md'
import type { Action } from '@/types'

/** The other products of the same group. */
export const Related: React.FC<{ title: string; items: Action[] }> = ({ title, items }) => (
  <nav aria-label={title} className="wrap related">
    <h2>{title}</h2>
    <ul>
      {items.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

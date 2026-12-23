import React from 'react'
import type { Action } from '@/types'

/** Links to the sections of a long page. */
export const Toc: React.FC<{ links: Action[] }> = ({ links }) => (
  <nav aria-label="Pe această pagină" className="wrap toc">
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href}>{l.label}</a>
        </li>
      ))}
    </ul>
  </nav>
)

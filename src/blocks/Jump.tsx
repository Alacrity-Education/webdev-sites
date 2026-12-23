import React from 'react'
import { joined } from '@/components/Md'
import type { Action } from '@/types'

/** Links to the sections of a long page. */
export const Jump: React.FC<{ label: string; links: Action[] }> = ({ label, links }) => (
  <nav aria-label={label} className="wrap jump">
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href}>{joined(l.label)}</a>
        </li>
      ))}
    </ul>
  </nav>
)

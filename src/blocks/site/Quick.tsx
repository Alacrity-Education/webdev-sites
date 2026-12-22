import React from 'react'

import type { LinkItem } from '@/components/site/content'
import { A, nb } from '@/components/site/ui'

/** The four most common tasks, under the first screen. */
export const Quick: React.FC<{ items: LinkItem[] }> = ({ items }) => (
  <nav className="quick" aria-label="Cele mai căutate">
    <ul className="wrap">
      {items.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{nb(l.label)}</A>
        </li>
      ))}
    </ul>
  </nav>
)

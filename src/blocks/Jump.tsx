import React from 'react'
import type { Action } from '@/types'

/** The row of sibling pages, as on the product pages of the original site; `current` marks this one. */
export const Jump: React.FC<{ label: string; items: Action[]; current?: string }> = ({ label, items, current }) => (
  <nav aria-label={label} className="wrap jump">
    <ul>
      {items.map((i) => (
        <li key={i.href}>
          <a aria-current={i.href === current ? 'page' : undefined} href={i.href}>
            {i.label}
          </a>
        </li>
      ))}
    </ul>
  </nav>
)

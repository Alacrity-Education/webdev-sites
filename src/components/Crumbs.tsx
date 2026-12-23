import React from 'react'
import type { Action } from '@/types'
import { A } from './Md'

/** The way back, above the title of a product page. */
export const Crumbs: React.FC<{ items: Action[] }> = ({ items }) => (
  <nav aria-label="Sunteți aici" className="crumbs">
    {items.map((i) => (
      <A href={i.href} key={i.href}>
        {i.label}
      </A>
    ))}
  </nav>
)

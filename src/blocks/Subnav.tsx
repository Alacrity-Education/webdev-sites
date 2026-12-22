import React from 'react'
import type { Action } from '@/types'
import { A } from '@/components/Md'

/** Links to the sections of a long page. */
export const Subnav: React.FC<{ label: string; items: Action[] }> = ({ label, items }) => (
  <nav aria-label={label} className="subnav">
    <ul className="wrap">
      {items.map((i) => (
        <li key={i.href}>
          {i.href.startsWith('#') ? <a href={i.href}>{i.label}</a> : <A href={i.href}>{i.label}</A>}
        </li>
      ))}
    </ul>
  </nav>
)

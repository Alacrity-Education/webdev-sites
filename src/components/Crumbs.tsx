import Link from 'next/link'
import React from 'react'
import type { Action } from '@/types'

export const Crumbs: React.FC<{ items: Action[] }> = ({ items }) => (
  <nav aria-label="Calea paginii" className="crumbs">
    <ol>
      {items.map((i) => (
        <li key={i.href}>
          <Link href={i.href}>{i.label}</Link>
        </li>
      ))}
    </ol>
  </nav>
)

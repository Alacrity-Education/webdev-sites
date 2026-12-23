import React from 'react'
import type { Action, Lang } from '@/types'
import { T } from '@/utilities/labels'

export const Crumbs: React.FC<{ items: Action[]; lang: Lang }> = ({ items, lang }) => (
  <nav aria-label={T[lang].crumbs} className="crumbs">
    <ol>
      {items.map((i) => (
        <li key={i.href}>
          <a href={i.href}>{i.label}</a>
        </li>
      ))}
    </ol>
  </nav>
)

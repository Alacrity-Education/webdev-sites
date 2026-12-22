import React from 'react'
import { T } from '@/i18n'
import type { Action, Lang } from '@/types'

/** Links to the sections of a long page. */
export const Jump: React.FC<{ lang: Lang; links: Action[] }> = ({ lang, links }) => (
  <nav aria-label={T[lang].onPage} className="jump wrap">
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href}>{l.label}</a>
        </li>
      ))}
    </ul>
  </nav>
)

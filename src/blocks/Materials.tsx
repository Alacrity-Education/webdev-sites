import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** Home page: the three materials side by side, each with its photo and the kinds the menu lists under it. */
export const Materials: React.FC<{ items: { title: string; href: string; image: Media; links: Action[] }[] }> = ({ items }) => (
  <section aria-label="Produse" className="materials">
    <div className="materials-back" />
    <ul className="wrap">
      {items.map((m) => (
        <li key={m.href}>
          <Picture media={m.image} priority />
          <h2>
            <A href={m.href}>{joined(m.title)}</A>
          </h2>
          <ul>
            {m.links.map((l) => (
              <li key={l.href}>
                <A href={l.href}>{joined(l.label)}</A>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </section>
)

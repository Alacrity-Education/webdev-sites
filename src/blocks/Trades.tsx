import React from 'react'
import { A, joined } from '@/components/Md'
import type { Action } from '@/types'

type Trade = { tone: 'lift' | 'print'; title: string; text: string; links: Action[] }

/** The company's two trades side by side, each in its colour, with its pages. */
export const Trades: React.FC<{ items: Trade[] }> = ({ items }) => (
  <div className="trades">
    {items.map((t) => (
      <section className={`trade trade-${t.tone}`} key={t.title}>
        <h2>{t.title}</h2>
        <p>{joined(t.text)}</p>
        <ul>
          {t.links.map((l) => (
            <li key={l.href}>
              <A href={l.href}>{l.label}</A>
            </li>
          ))}
        </ul>
      </section>
    ))}
  </div>
)

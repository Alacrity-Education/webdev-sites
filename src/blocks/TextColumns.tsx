import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

type Column = { title: string; text?: string[]; list?: string[]; actions?: Action[] }

/** Two or three short texts side by side, each with an optional list. */
export const TextColumns: React.FC<{ title?: string; items: Column[]; tone?: 'pale' }> = ({ title, items, tone }) => {
  const H = title ? 'h3' : 'h2'
  return (
    <section className={tone ? `band tone-${tone}` : 'band'}>
      <div className="wrap stack">
        {title && <h2>{joined(title)}</h2>}
        <div className={`columns columns-${items.length}`}>
          {items.map((c) => (
            <div className="prose" key={c.title}>
              <H>{joined(c.title)}</H>
              <Paragraphs text={c.text} />
              {c.list && (
                <ul className="ticks">
                  {c.list.map((l) => (
                    <li key={l}>
                      <Md>{l}</Md>
                    </li>
                  ))}
                </ul>
              )}
              <Buttons actions={c.actions} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

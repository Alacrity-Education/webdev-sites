import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'

/** How to get an offer, in numbered steps: the one dark area of a page. */
export const Steps: React.FC<{ title: string; items: { title: string; text: string }[]; actions?: Action[] }> = ({ title, items, actions }) => (
  <section className="steps">
    <div className="wrap stack">
      <h2>{joined(title)}</h2>
      <ol>
        {items.map((s) => (
          <li key={s.title}>
            <h3>{joined(s.title)}</h3>
            <p>
              <Md>{s.text}</Md>
            </p>
          </li>
        ))}
      </ol>
      <Buttons actions={actions} />
    </div>
  </section>
)

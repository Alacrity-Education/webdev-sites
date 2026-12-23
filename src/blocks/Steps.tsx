import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'

type Props = { title: string; items: { label: string; text: string }[]; actions?: Action[] }

/** How an offer is made, in order. */
export const Steps: React.FC<Props> = ({ title, items, actions }) => (
  <section className="band tone-pale">
    <div className="wrap steps">
      <div>
        <h2>{joined(title)}</h2>
        <Buttons actions={actions} />
      </div>
      <ol>
        {items.map((i) => (
          <li key={i.label}>
            <h3>{joined(i.label)}</h3>
            <p>{joined(i.text)}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
)

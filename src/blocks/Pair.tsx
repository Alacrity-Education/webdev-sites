import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** Short texts of equal weight, side by side. */
export const Pair: React.FC<{ items: { title: string; text: string[]; actions?: Action[] }[]; tone?: 'pale' }> = ({ items, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`}>
    <div className="wrap pair">
      {items.map((i) => (
        <div className="prose" key={i.title}>
          <h2>{joined(i.title)}</h2>
          <Paragraphs text={i.text} />
          <Buttons actions={i.actions} plain />
        </div>
      ))}
    </div>
  </section>
)

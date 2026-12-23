import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Bullets } from './Services'

type Part = { title: string; text?: string[]; list?: string[]; after?: string[]; actions?: Action[] }

/** Two or three short texts side by side. */
export const Columns: React.FC<{ items: Part[] }> = ({ items }) => (
  <section className="band tone-pale">
    <div className="wrap columns">
      {items.map((i) => (
        <div className="prose" key={i.title}>
          <h2>{joined(i.title)}</h2>
          <Paragraphs text={i.text} />
          {i.list && <Bullets list={i.list} />}
          <Paragraphs text={i.after} />
          <Buttons actions={i.actions} />
        </div>
      ))}
    </div>
  </section>
)

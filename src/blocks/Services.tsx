import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Drawing } from '@/components/Street'
import type { Action } from '@/types'
import { Bullets } from './Bullets'

type Item = { id: string; title: string; text: string[]; list?: string[]; after?: string[]; actions?: Action[] }

/** The services one under another, each beside its drawing from the front page. */
export const Services: React.FC<{ items: Item[] }> = ({ items }) => (
  <div className="band">
    <div className="wrap services">
      {items.map((i) => (
        <section id={i.id} key={i.id}>
          <Drawing of={i.id} />
          <div className="prose">
            <h2>{joined(i.title)}</h2>
            <Paragraphs text={i.text} />
            {i.list && <Bullets list={i.list} />}
            <Paragraphs text={i.after} />
            <Buttons actions={i.actions} />
          </div>
        </section>
      ))}
    </div>
  </div>
)

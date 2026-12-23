import React from 'react'
import { Drawing } from '@/components/drawings'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** How far the P 715 pumps, drawn to scale, with the figures beside the drawing. */
export const Reach: React.FC<{ title: string; id?: string; items: { value: string; text: string }[]; text?: string[]; actions?: Action[] }> = ({ title, id, items, text, actions }) => (
  <section className="band tone-pale reach" id={id}>
    <div className="wrap">
      <div className="reach-words">
        <h2>{joined(title)}</h2>
        <dl>
          {items.map((i) => (
            <div key={i.text}>
              <dt>{joined(i.text)}</dt>
              <dd>{joined(i.value)}</dd>
            </div>
          ))}
        </dl>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <Drawing name="reach" />
    </div>
  </section>
)

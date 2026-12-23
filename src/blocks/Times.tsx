import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** How to ask for a quote, beside how long the quote and the delivery take. */
export const Times: React.FC<{ title: string; id?: string; text: string[]; actions?: Action[]; items: { value: string; label: string }[]; note: string }> = ({ title, id, text, actions, items, note }) => (
  <section className="band" id={id}>
    <div className="wrap two">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <div>
        <dl className="times">
          {items.map((i) => (
            <div key={i.value}>
              <dt>{joined(i.label)}</dt>
              <dd>{joined(i.value)}</dd>
            </div>
          ))}
        </dl>
        <p className="note">
          <Md>{note}</Md>
        </p>
      </div>
    </div>
  </section>
)

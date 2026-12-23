import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

type Panel = { title: string; text: string[]; list?: string[]; actions?: Action[] }

/** Two subjects side by side on one flat navy area. */
export const Duo: React.FC<{ items: Panel[] }> = ({ items }) => (
  <section className="duo">
    <div className="wrap duo-row">
      {items.map((p) => (
        <div className="prose" key={p.title}>
          <h2>{joined(p.title)}</h2>
          <Paragraphs text={p.text} />
          {p.list && (
            <ul className="bullets">
              {p.list.map((l) => (
                <li key={l}>
                  <Md>{l}</Md>
                </li>
              ))}
            </ul>
          )}
          <Buttons actions={p.actions} />
        </div>
      ))}
    </div>
  </section>
)

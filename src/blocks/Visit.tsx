import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

type Column = { title: string; big?: string[]; text?: string[]; actions?: Action[] }

/** The red band of the home page: how to call, when, and where. */
export const Visit: React.FC<{ columns: Column[] }> = ({ columns }) => (
  <section className="visit corner">
    <div className="wrap">
      {columns.map((c) => (
        <div key={c.title}>
          <h2>{joined(c.title)}</h2>
          {c.big && (
            <div className="big">
              <Paragraphs text={c.big} />
            </div>
          )}
          <Paragraphs text={c.text} />
          <Buttons actions={c.actions} />
        </div>
      ))}
    </div>
  </section>
)

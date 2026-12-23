import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Column = { title: string; text?: string[]; list?: string[]; actions?: Action[] }

/** Two short texts or lists side by side. */
export const Columns: React.FC<SectionProps & { items: Column[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="columns">
      {items.map((c) => (
        <div className="prose" key={c.title}>
          <h2>{joined(c.title)}</h2>
          <Paragraphs text={c.text} />
          {c.list && (
            <ul className={`bullets${c.list.length > 10 ? ' bullets-long' : ''}`}>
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
  </Section>
)

import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; id?: string; text?: string[]; list?: string[]; actions?: Action[] }

/** Two or more short texts side by side, each under its own heading. */
export const Columns: React.FC<SectionProps & { items: Item[]; actions?: Action[] }> = ({ items, actions, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className="columns">
        {items.map((i) => (
          <div className="prose" id={i.id} key={i.title}>
            <H>{joined(i.title)}</H>
            <Paragraphs text={i.text} />
            {i.list && (
              <ul className="bullets">
                {i.list.map((l) => (
                  <li key={l}>
                    <Md>{l}</Md>
                  </li>
                ))}
              </ul>
            )}
            <Buttons actions={i.actions} />
          </div>
        ))}
      </div>
      <Buttons actions={actions} />
    </Section>
  )
}

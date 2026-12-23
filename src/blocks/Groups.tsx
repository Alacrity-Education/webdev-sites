import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Short lists side by side, each under its own heading. */
export const Groups: React.FC<SectionProps & { items: { title: string; items: string[] }[]; actions?: Action[] }> = ({ items, actions, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className="groups">
        {items.map((g) => (
          <div key={g.title}>
            <H>{joined(g.title)}</H>
            <ul className="bullets">
              {g.items.map((i) => (
                <li key={i}>{joined(i)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Buttons actions={actions} />
    </Section>
  )
}

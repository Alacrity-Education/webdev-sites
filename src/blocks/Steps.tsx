import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Ways of doing one thing, side by side. */
export const Steps: React.FC<SectionProps & { items: { title: string; text: string }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="steps">
      {items.map((i) => (
        <li key={i.title}>
          <h3>{i.title}</h3>
          <p>
            <Md>{i.text}</Md>
          </p>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)

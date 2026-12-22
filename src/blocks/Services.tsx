import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** What the company does, one line each. */
export const Services: React.FC<SectionProps & { items: string[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((s) => (
        <li key={s}>
          <Md>{s}</Md>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)

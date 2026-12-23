import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** What the company does, as a list in two columns. */
export const Services: React.FC<SectionProps & { items: string[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((s) => (
        <li key={s}>{joined(s)}</li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)

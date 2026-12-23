import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** A list of names in columns. */
export const Names: React.FC<SectionProps & { items: string[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="names">
      {items.map((n) => (
        <li key={n}>{joined(n)}</li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)

import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** The works, by name only, in two columns. */
export const Names: React.FC<SectionProps & { items: string[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="names">
      {items.map((i) => (
        <li key={i}>{joined(i)}</li>
      ))}
    </ul>
    <Buttons actions={actions} quiet />
  </Section>
)

import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** The kinds of work in the company's portfolio, in columns. */
export const Works: React.FC<SectionProps & { items: string[]; actions?: Action[] }> = ({ items, actions, lang: _, ...section }) => (
  <Section {...section}>
    <ul className="works">
      {items.map((w) => (
        <li key={w}>{joined(w)}</li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)

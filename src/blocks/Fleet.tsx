import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Types of ships, in large letters, in columns. */
export const Fleet: React.FC<SectionProps & { list: string[]; actions?: Action[] }> = ({ list, actions, ...section }) => (
  <Section {...section}>
    <ul className="fleet">
      {list.map((l) => (
        <li key={l}>{joined(l)}</li>
      ))}
    </ul>
    <Buttons actions={actions} quiet />
  </Section>
)

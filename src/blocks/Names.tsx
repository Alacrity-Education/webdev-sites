import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Company names, large, one per row in columns. */
export const Names: React.FC<SectionProps & { names: string[]; more?: string; actions?: Action[] }> = ({ names, more, actions, ...section }) => (
  <Section {...section}>
    <ul className="names">
      {names.map((n) => (
        <li key={n}>{n}</li>
      ))}
    </ul>
    {more && <p>{joined(more)}</p>}
    <Buttons actions={actions} />
  </Section>
)

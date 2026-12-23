import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Names in columns, each with an optional line of text. */
export const Names: React.FC<SectionProps & { items: { name: string; text?: string }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className={items.some((i) => i.text) ? 'names names-text' : 'names'}>
      {items.map((i) => (
        <li key={i.name}>
          <strong>{i.name}</strong>
          {i.text && <span>{joined(i.text)}</span>}
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)

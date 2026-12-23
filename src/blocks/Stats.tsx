import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Published figures with what they count; `note` says where they come from. */
export const Stats: React.FC<SectionProps & { items: { value: string; label: string }[]; note: string; actions?: Action[] }> = ({ items, note, actions, ...section }) => (
  <Section {...section}>
    <ul className="stats">
      {items.map((i) => (
        <li key={i.label}>
          <strong>{joined(i.value)}</strong> {joined(i.label)}
        </li>
      ))}
    </ul>
    <p className="note">
      <Md>{note}</Md>
    </p>
    <Buttons actions={actions} />
  </Section>
)

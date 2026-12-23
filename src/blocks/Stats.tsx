import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** A few figures about the nursery. */
export const Stats: React.FC<SectionProps & { items: { value: string; label: string }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <dl className="stats">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{joined(i.label)}</dt>
          <dd>{joined(i.value)}</dd>
        </div>
      ))}
    </dl>
    <Buttons actions={actions} />
  </Section>
)

import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Reference works, one per line: the building, then the place or the kind of work. */
export const Works: React.FC<SectionProps & { items: { name: string; note?: string }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="works">
      {items.map((w) => (
        <li key={w.name + w.note}>
          <strong>{joined(w.name)}</strong>
          {w.note && <span>{joined(w.note)}</span>}
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)

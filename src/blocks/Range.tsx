import React from 'react'
import { Drawing, type Kind } from '@/components/Drawing'
import { Section, type SectionProps } from './Section'

/** What the company makes, each kind with its elevation. */
export const Range: React.FC<SectionProps & { items: { kind: Kind; title: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="range">
      {items.map((i) => (
        <li key={i.kind}>
          <Drawing kind={i.kind} />
          <h3>{i.title}</h3>
        </li>
      ))}
    </ul>
  </Section>
)

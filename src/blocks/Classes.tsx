import React from 'react'
import { Section, type SectionProps } from './Section'

/** Concrete classes: the older mark (B) beside the class (C). */
export const Classes: React.FC<SectionProps & { items: [string, string][] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="classes">
      {items.map(([b, c]) => (
        <li key={b}>
          <strong>{b}</strong> <span>{c}</span>
        </li>
      ))}
    </ul>
  </Section>
)

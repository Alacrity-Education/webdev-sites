import React from 'react'
import { Section, type SectionProps } from './Section'

/** A plain list of names in columns. */
export const Names: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="names">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  </Section>
)

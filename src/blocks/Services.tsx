import React from 'react'
import { Section, type SectionProps } from './Section'

/** What the company does for each product: short names in ruled cells. */
export const Services: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  </Section>
)

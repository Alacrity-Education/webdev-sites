import React from 'react'
import { Section, type SectionProps } from './Section'

/** The partners named by the company. */
export const Brands: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="brands">
      {items.map((b) => (
        <li key={b}>{b}</li>
      ))}
    </ul>
  </Section>
)

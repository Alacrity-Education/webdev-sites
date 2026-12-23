import React from 'react'
import { Section, type SectionProps } from './Section'

/** Brand names as text; `href` is the product list filtered by that brand. */
export const Brands: React.FC<SectionProps & { items: { name: string; href?: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="brands">
      {items.map((b) => (
        <li key={b.name}>{b.href ? <a href={b.href}>{b.name}</a> : <span>{b.name}</span>}</li>
      ))}
    </ul>
  </Section>
)

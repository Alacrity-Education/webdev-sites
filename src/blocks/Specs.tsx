import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Machines and workshops: name on the left, published size or capacity on the right. */
export const Specs: React.FC<SectionProps & { items: { name: string; spec?: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="specs">
      {items.map((s) => (
        <li key={s.name}>
          <span>{joined(s.name)}</span>
          {s.spec && <strong>{s.spec}</strong>}
        </li>
      ))}
    </ul>
  </Section>
)

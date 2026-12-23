import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The published warranty periods, with where they come from. */
export const Warranty: React.FC<SectionProps & { items: { years: number; part: string }[]; source: string }> = ({ items, source, ...section }) => (
  <Section {...section}>
    <ul className="years">
      {items.map((i) => (
        <li key={i.part}>
          <strong>{joined(`${i.years} ani`)}</strong> {i.part}
        </li>
      ))}
    </ul>
    <p className="note">
      <Md>{source}</Md>
    </p>
  </Section>
)

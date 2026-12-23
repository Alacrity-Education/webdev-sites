import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Makes of machines, as large words. */
export const Brands: React.FC<SectionProps & { items: string[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="brands">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)

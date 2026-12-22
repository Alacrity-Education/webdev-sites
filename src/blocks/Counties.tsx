import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The counties served, in a row. */
export const Counties: React.FC<SectionProps & { items: string[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="counties">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
    {note && <p className="note">{joined(note)}</p>}
  </Section>
)

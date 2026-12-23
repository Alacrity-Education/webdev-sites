import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** A list of names in columns: places or clients. */
export const Names: React.FC<SectionProps & { items: string[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="names">
      {items.map((n) => (
        <li key={n}>{joined(n)}</li>
      ))}
    </ul>
    {note && <p>{joined(note)}</p>}
  </Section>
)

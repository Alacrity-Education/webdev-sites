import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Short entries: a name and one line about it. */
export const Names: React.FC<SectionProps & { items: { name: string; text?: string }[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="names">
      {items.map((i) => (
        <li key={i.name}>
          <strong>{joined(i.name)}</strong>
          {i.text && <span>{joined(i.text)}</span>}
        </li>
      ))}
    </ul>
    {note && (
      <p>
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)

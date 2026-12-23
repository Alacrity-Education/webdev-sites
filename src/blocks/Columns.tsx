import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Short texts side by side, each under its own heading. */
export const Columns: React.FC<SectionProps & { items: { name: string; text: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="columns">
      {items.map((c) => (
        <li key={c.name}>
          <h3>{joined(c.name)}</h3>
          <Paragraphs text={c.text} />
        </li>
      ))}
    </ul>
  </Section>
)

import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Short entries in the firm's order: partners, certificates. */
export const Names: React.FC<SectionProps & { items: { name: string; text?: string }[]; source: string }> = ({ items, source, ...section }) => (
  <Section {...section}>
    <ul className="names">
      {items.map((i) => (
        <li key={i.name}>
          <strong>{joined(i.name)}</strong>
          {i.text && <span>{joined(i.text)}</span>}
        </li>
      ))}
    </ul>
    <p className="source">
      <Md>{source}</Md>
    </p>
  </Section>
)

import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

export const Clients: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="clients">
      {items.map((c) => (
        <li key={c}>{joined(c)}</li>
      ))}
    </ul>
  </Section>
)

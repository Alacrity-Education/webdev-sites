import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Heading on the left, short statements as rows on the right. */
export const Points: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section} beside>
    <ul className="points">
      {items.map((t) => (
        <li key={t}>{joined(t)}</li>
      ))}
    </ul>
  </Section>
)

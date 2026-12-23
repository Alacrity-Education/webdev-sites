import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Years and what happened in them. */
export const Timeline: React.FC<SectionProps & { items: { year: string; text: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="years">
      {items.map((i) => (
        <li key={i.year}>
          <h3>{i.year}</h3>
          {i.text.map((t) => (
            <p key={t}>{joined(t)}</p>
          ))}
        </li>
      ))}
    </ol>
  </Section>
)

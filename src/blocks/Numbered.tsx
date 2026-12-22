import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The award categories: the foundation numbers them, so the numbers stay. */
export const Numbered: React.FC<SectionProps & { items: { text: string; note?: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="numbered">
      {items.map((i) => (
        <li key={i.text}>
          <Md>{i.text}</Md>
          {i.note && <strong>{i.note}</strong>}
        </li>
      ))}
    </ol>
  </Section>
)

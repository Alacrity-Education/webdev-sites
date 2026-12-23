import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** A plain list in one, two or three columns. */
export const List: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="list bullets">
      {items.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </ul>
  </Section>
)

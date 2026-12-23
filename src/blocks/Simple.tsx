import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** A plain list; `after` is the sentence that answers or closes it. */
export const List: React.FC<SectionProps & { items: string[]; after?: string }> = ({ items, after, ...section }) => (
  <Section {...section}>
    <ul className="rows">
      {items.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </ul>
    {after && (
      <p className="after">
        <Md>{after}</Md>
      </p>
    )}
  </Section>
)

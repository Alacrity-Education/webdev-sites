import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Short texts side by side. */
export const Columns: React.FC<SectionProps & { items: { title: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="columns">
      {items.map((i) => (
        <li key={i.title}>
          <h3>{joined(i.title)}</h3>
          <p>
            <Md>{i.text}</Md>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)

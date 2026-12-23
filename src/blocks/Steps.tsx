import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** What happens, in order. */
export const Steps: React.FC<SectionProps & { items: { title: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="steps">
      {items.map((s) => (
        <li key={s.title}>
          <h3>{joined(s.title)}</h3>
          <p>
            <Md>{s.text}</Md>
          </p>
        </li>
      ))}
    </ol>
  </Section>
)

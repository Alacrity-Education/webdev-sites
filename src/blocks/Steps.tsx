import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The stages of the work, in order. */
export const Steps: React.FC<SectionProps & { items: { title: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="steps">
      {items.map((i) => (
        <li key={i.title}>
          <h3>{i.title}</h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ol>
  </Section>
)

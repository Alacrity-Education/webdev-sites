import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The company's history, year by year. */
export const Timeline: React.FC<SectionProps & { items: { year: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="timeline">
      {items.map((i) => (
        <li key={i.year}>
          <strong>{i.year}</strong>
          <p>
            <Md>{i.text}</Md>
          </p>
        </li>
      ))}
    </ol>
  </Section>
)

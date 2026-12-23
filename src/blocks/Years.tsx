import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The company's history, one row per year. */
export const Years: React.FC<SectionProps & { items: { year: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section} beside>
    <ol className="years">
      {items.map((y) => (
        <li key={y.year}>
          <strong>{joined(y.year)}</strong>
          <p>
            <Md>{y.text}</Md>
          </p>
        </li>
      ))}
    </ol>
  </Section>
)

import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Areas the firm says it looks after, with the page they come from. */
export const Figures: React.FC<SectionProps & { items: { value: string; text: string }[]; source: string }> = ({ items, source, ...section }) => (
  <Section {...section}>
    <dl className="figures">
      {items.map((i) => (
        <div key={i.value}>
          <dt>{joined(i.value)}</dt>
          <dd>{joined(i.text)}</dd>
        </div>
      ))}
    </dl>
    <p className="source">
      <Md>{source}</Md>
    </p>
  </Section>
)

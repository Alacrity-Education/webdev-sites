import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Results in numbers. The source, with its year, is required. */
export const Figures: React.FC<SectionProps & { items: { value: string; label: string }[]; source: string }> = ({
  items,
  source,
  ...section
}) => (
  <Section {...section}>
    <ul className="figures">
      {items.map((i) => (
        <li key={i.label}>
          <strong>{i.value}</strong> <span>{i.label}</span>
        </li>
      ))}
    </ul>
    <p className="source">
      <Md>{source}</Md>
    </p>
  </Section>
)

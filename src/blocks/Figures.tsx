import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Numbers with their source. `source` is required: no figure appears without one. */
export const Figures: React.FC<SectionProps & { items: { value: string; label: string }[]; source: string }> = ({ items, source, ...section }) => (
  <Section {...section}>
    <dl className="figures">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{joined(i.label)}</dt>
          <dd>{i.value}</dd>
        </div>
      ))}
    </dl>
    <p className="note">
      <Md>{source}</Md>
    </p>
  </Section>
)

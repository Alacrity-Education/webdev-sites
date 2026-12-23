import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Label and value. A value that starts with "Por completar" is still to come from the company. */
export const Facts: React.FC<SectionProps & { items: { label: string; value: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((f) => (
        <div key={f.label}>
          <dt>{joined(f.label)}</dt>
          <dd>{f.value.startsWith('Por completar') ? <span className="todo">{f.value}</span> : <Md>{f.value}</Md>}</dd>
        </div>
      ))}
    </dl>
  </Section>
)

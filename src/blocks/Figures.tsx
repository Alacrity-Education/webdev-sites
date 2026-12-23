import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Figures with what they count. */
export const Figures: React.FC<SectionProps & { items: { value: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="figures">
      {items.map((i) => (
        <div key={i.text}>
          <dt>{i.value}</dt>
          <dd>{joined(i.text)}</dd>
        </div>
      ))}
    </dl>
  </Section>
)

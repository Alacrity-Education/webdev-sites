import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Labels and values. A value with several lines (\n) shows one per line. */
export const Facts: React.FC<SectionProps & { items: { label: string; value: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          {f.value.split('\n').map((line, i) => (
            <dd key={i}>
              <Md>{line}</Md>
            </dd>
          ))}
        </div>
      ))}
    </dl>
  </Section>
)

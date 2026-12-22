import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Labels and values. */
export const Facts: React.FC<SectionProps & { items: { label: string; value: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd>
            <Md lang={section.lang}>{f.value}</Md>
          </dd>
        </div>
      ))}
    </dl>
  </Section>
)

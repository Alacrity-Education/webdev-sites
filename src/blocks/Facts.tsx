import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Fact = { label: string; value: string }

/** Labels and values. A value with several lines (\n) shows one per line. */
export const Facts: React.FC<SectionProps & { items: Fact[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd>
            {f.value.split('\n').map((line, i) => (
              <span key={i}>
                <Md>{line}</Md>
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  </Section>
)

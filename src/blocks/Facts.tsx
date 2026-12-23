import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

export const Facts: React.FC<SectionProps & { items: { label: string; value: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{joined(i.label)}</dt>
          <dd>
            {i.value.split('\n').map((line) => (
              <p key={line}>
                <Md>{line}</Md>
              </p>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  </Section>
)

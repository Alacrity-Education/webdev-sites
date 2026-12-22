import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from '../Section/Component'

export const Facts: React.FC<{ items: { label: string; value: string }[] }> = ({ items }) => (
  <dl className="facts">
    {items.map((i) => (
      <div key={i.label}>
        <dt>{i.label}</dt>
        <dd>
          <Md>{i.value}</Md>
        </dd>
      </div>
    ))}
  </dl>
)

export const FactsBlock: React.FC<SectionProps & { items: { label: string; value: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <Facts items={items} />
  </Section>
)

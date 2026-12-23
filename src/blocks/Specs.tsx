import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Products and what each is made of: a row per product. */
export const Specs: React.FC<SectionProps & { items: { title: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="specs">
      {items.map((i) => (
        <div key={i.title}>
          <dt>{joined(i.title)}</dt>
          <dd>{joined(i.text)}</dd>
        </div>
      ))}
    </dl>
  </Section>
)

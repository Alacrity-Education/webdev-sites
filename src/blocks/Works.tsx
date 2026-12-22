import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Reference works: client and published area. */
export const Works: React.FC<SectionProps & { items: { name: string; area: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="works">
      {items.map((w) => (
        <div key={w.name}>
          <dt>{joined(w.name)}</dt>
          <dd>{w.area}</dd>
        </div>
      ))}
    </dl>
  </Section>
)

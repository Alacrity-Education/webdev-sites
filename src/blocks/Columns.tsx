import React from 'react'
import { joined } from '@/components/Md'
import { Bullets, Section, type SectionProps } from './Section'

/** Short lists side by side, each under its own heading. */
export const Columns: React.FC<SectionProps & { items: { title: string; list: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="columns">
      {items.map((c) => (
        <div key={c.title}>
          <h3>{joined(c.title)}</h3>
          <Bullets list={c.list} />
        </div>
      ))}
    </div>
  </Section>
)

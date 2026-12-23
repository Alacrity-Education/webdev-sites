import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

export const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="bullets">
    {items.map((l) => (
      <li key={l}>{joined(l)}</li>
    ))}
  </ul>
)

/** Titled lists side by side. */
export const Columns: React.FC<SectionProps & { items: { title: string; list: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="columns">
      {items.map((i) => (
        <div key={i.title}>
          <h3>{i.title}</h3>
          <Bullets items={i.list} />
        </div>
      ))}
    </div>
  </Section>
)

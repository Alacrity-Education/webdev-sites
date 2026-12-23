import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Two short lists beside each other. */
export const Columns: React.FC<SectionProps & { items: { title: string; list: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="columns">
      {items.map((c) => (
        <div key={c.title}>
          <h2>{c.title}</h2>
          <ul className="bullets">
            {c.list.map((l) => (
              <li key={l}>{joined(l)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

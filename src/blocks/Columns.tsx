import React from 'react'
import { Section, type SectionProps } from './Section'

/** Lists side by side. */
export const Columns: React.FC<SectionProps & { items: { title: string; list: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="columns">
      {items.map((c) => (
        <div key={c.title}>
          <h3>{c.title}</h3>
          <ul className="bullets">
            {c.list.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

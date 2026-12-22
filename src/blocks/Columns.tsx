import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Short lists side by side, each under its own heading. */
export const Columns: React.FC<SectionProps & { lists: { title: string; items: string[] }[] }> = ({ lists, ...section }) => (
  <Section {...section}>
    <div className="columns">
      {lists.map((l) => (
        <div key={l.title}>
          <h3>{joined(l.title)}</h3>
          <ul className="ruled">
            {l.items.map((i) => (
              <li key={i}>{joined(i)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

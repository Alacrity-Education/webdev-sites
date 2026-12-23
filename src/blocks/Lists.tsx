import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** One or two short lists of names, each in as many columns as fit. */
export const Lists: React.FC<SectionProps & { lists: { title: string; items: string[] }[] }> = ({ lists, ...section }) => (
  <Section {...section}>
    <div className="lists">
      {lists.map((l) => (
        <div key={l.title}>
          <h3>{l.title}</h3>
          <ul>
            {l.items.map((i) => (
              <li key={i}>{joined(i)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

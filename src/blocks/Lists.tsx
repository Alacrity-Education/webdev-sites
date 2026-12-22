import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Ruled lists with a heading each, side by side on wide screens. */
export const Lists: React.FC<SectionProps & { lists: { title: string; id?: string; items: string[] }[] }> = ({ lists, ...section }) => (
  <Section {...section}>
    <div className="lists">
      {lists.map((l) => (
        <section id={l.id} key={l.title}>
          <h2>{joined(l.title)}</h2>
          <ul>
            {l.items.map((i) => (
              <li key={i}>{joined(i)}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </Section>
)

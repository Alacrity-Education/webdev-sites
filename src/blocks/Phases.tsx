import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The three fattening phases, in order, each with the same rows. */
export const Phases: React.FC<SectionProps & { items: { title: string; rows: [string, string][] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="phases">
      {items.map((i) => (
        <li key={i.title}>
          <h3>{i.title}</h3>
          <dl>
            {i.rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{joined(v)}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ol>
  </Section>
)

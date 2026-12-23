import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Two short lists side by side, each under its own heading. */
export const Columns: React.FC<SectionProps & { columns: { name: string; items?: string[]; text?: string[] }[] }> = ({ columns, ...section }) => (
  <Section {...section}>
    <div className="columns">
      {columns.map((c) => (
        <div key={c.name}>
          <h3>{joined(c.name)}</h3>
          {c.items && (
            <ul className="points">
              {c.items.map((t) => (
                <li key={t}>{joined(t)}</li>
              ))}
            </ul>
          )}
          <Paragraphs text={c.text} />
        </div>
      ))}
    </div>
  </Section>
)

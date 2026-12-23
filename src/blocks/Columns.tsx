import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Two or three short lists side by side. */
export const Columns: React.FC<SectionProps & { columns: { title: string; items: string[] }[] }> = ({ columns, ...section }) => (
  <Section {...section}>
    <div className="columns">
      {columns.map((c) => (
        <div key={c.title}>
          <h3>{c.title}</h3>
          <ul className="points">
            {c.items.map((t) => (
              <li key={t}>
                <Md>{t}</Md>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

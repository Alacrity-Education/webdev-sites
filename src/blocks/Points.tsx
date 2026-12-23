import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Column = { title: string; items: string[] }

/** Lists side by side, each under its own heading. */
export const Points: React.FC<SectionProps & { columns: Column[]; note?: string }> = ({ columns, note, ...section }) => (
  <Section {...section}>
    <div className="points">
      {columns.map((c) => (
        <div key={c.title}>
          <h3>{joined(c.title)}</h3>
          <ul>
            {c.items.map((t) => (
              <li key={t}>
                <Md>{t}</Md>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)

import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Row = { title: string; href: string; text: string; limit?: string }

/** The groups of the menu as a list: name, what is made, the largest published size. */
export const Groups: React.FC<SectionProps & { rows: Row[] }> = ({ rows, ...section }) => (
  <Section {...section}>
    <ul className="groups">
      {rows.map((r) => (
        <li key={r.href}>
          <A href={r.href}>
            <strong>{joined(r.title)}</strong>
            <span>{joined(r.text)}</span>
            {r.limit && <em>{joined(r.limit)}</em>}
          </A>
        </li>
      ))}
    </ul>
  </Section>
)

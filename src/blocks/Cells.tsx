import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Cell = { title: string; text: string; href: string }

/** Every service as one cell of a solar panel: dark, with cut corners. */
export const Cells: React.FC<SectionProps & { items: Cell[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cells">
      {items.map((c) => (
        <li key={c.href}>
          <A href={c.href}>
            <strong>{joined(c.title)}</strong>
            <span>{joined(c.text)}</span>
          </A>
        </li>
      ))}
    </ul>
  </Section>
)

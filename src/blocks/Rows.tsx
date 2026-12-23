import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** One line per page: its name, then what it covers. */
export const Rows: React.FC<SectionProps & { items: { title: string; href: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="rows">
      {items.map((i) => (
        <li key={i.href}>
          <h2>
            <A href={i.href}>{i.title}</A>
          </h2>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

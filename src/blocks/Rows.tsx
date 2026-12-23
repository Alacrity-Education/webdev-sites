import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Links with a short description, in two columns on wide screens. */
export const Rows: React.FC<SectionProps & { items: { name: string; text: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="rows">
      {items.map((r) => (
        <li key={r.name}>
          <A href={r.href}>
            <strong>{joined(r.name)}</strong>
          </A>
          <span>{joined(r.text)}</span>
        </li>
      ))}
    </ul>
  </Section>
)

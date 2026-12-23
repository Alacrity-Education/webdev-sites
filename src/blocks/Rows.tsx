import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** A list of pages: title and one or two sentences each. */
export const Rows: React.FC<SectionProps & { items: { title: string; text: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="rows">
      {items.map((i) => (
        <li key={i.href}>
          <h2>
            <A href={i.href}>{joined(i.title)}</A>
          </h2>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

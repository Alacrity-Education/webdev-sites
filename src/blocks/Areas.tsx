import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The kinds of work, in short; each title leads to its full description. */
export const Areas: React.FC<SectionProps & { items: { title: string; text: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="areas">
      {items.map((i) => (
        <li key={i.href}>
          <h3>
            <A href={i.href}>{i.title}</A>
          </h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

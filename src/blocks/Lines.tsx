import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The company's lines of work, one column each; the title is the link. */
export const Lines: React.FC<SectionProps & { items: { title: string; text: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="lines">
      {items.map((i) => (
        <li key={i.href}>
          <h3>
            <A href={i.href}>{joined(i.title)}</A>
          </h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Pages to read elsewhere: title and one line about each. */
export const Links: React.FC<SectionProps & { items: { label: string; href: string; about?: string }[] }> = ({ items, ...section }) => (
  <Section {...section} beside>
    <ul className="points links">
      {items.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{joined(l.label)}</A>
          {l.about && <span>{joined(l.about)}</span>}
        </li>
      ))}
    </ul>
  </Section>
)

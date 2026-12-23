import React from 'react'
import { A } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Pages of a group, each with one line of explanation. */
export const Links: React.FC<SectionProps & { items: { title: string; href: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="links">
      {items.map((l) => (
        <li key={l.href}>
          <A href={l.href}>
            <strong>{l.title}</strong>
            <span>{l.text}</span>
          </A>
        </li>
      ))}
    </ul>
  </Section>
)

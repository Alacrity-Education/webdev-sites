import React from 'react'
import { A } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Catalogues and other documents on the official site, with their year and size. */
export const Documents: React.FC<SectionProps & { items: { title: string; href: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="documents">
      {items.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.title}</A>
          <span>{l.text}</span>
        </li>
      ))}
    </ul>
  </Section>
)

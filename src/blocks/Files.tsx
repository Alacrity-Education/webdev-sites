import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Documents on the company's own site, with what they are and their date. */
export const Files: React.FC<SectionProps & { items: { title: string; about: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="files">
      {items.map((f) => (
        <li key={f.href}>
          <A href={f.href}>{joined(f.title)}</A>
          <span>{joined(f.about)}</span>
        </li>
      ))}
    </ul>
  </Section>
)

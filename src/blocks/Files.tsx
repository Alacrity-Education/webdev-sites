import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Documents and recordings on the federation's own site, with type and size. */
export const Files: React.FC<SectionProps & { items: { title: string; href: string; meta: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="files">
      {items.map((i) => (
        <li key={i.href}>
          <A href={i.href}>{joined(i.title)}</A>
          <span>{i.meta}</span>
        </li>
      ))}
    </ul>
  </Section>
)

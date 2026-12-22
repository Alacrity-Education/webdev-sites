import React from 'react'
import { A } from '@/components/Md'
import { Section, type SectionProps } from '../Section/Component'

/** Links to files and pages on the organisation's own site; nothing is copied here. */
export const DocumentsBlock: React.FC<SectionProps & { items: { label: string; href: string; note?: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="documents">
      {items.map((i) => (
        <li key={i.href}>
          <A href={i.href}>{i.label}</A>
          {i.note && <span>{i.note}</span>}
        </li>
      ))}
    </ul>
  </Section>
)

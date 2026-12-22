import React from 'react'
import { Section, type SectionProps } from '../Section/Component'

/** Links to files on the organisation's own site; nothing is copied here. */
export const DocumentsBlock: React.FC<SectionProps & { items: { label: string; href: string; note?: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="documents">
      {items.map((i) => (
        <li key={i.href}>
          <a href={i.href}>{i.label}</a>
          {i.note && <span>{i.note}</span>}
        </li>
      ))}
    </ul>
  </Section>
)

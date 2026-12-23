import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

export type Row = { label: string; href: string; text?: string; meta?: string }

/** An index: what it is, who or what for, how long. */
export const RowList: React.FC<{ items: Row[] }> = ({ items }) => (
  <ul className="rows">
    {items.map((r) => (
      <li key={r.href + r.label}>
        <A href={r.href}>{joined(r.label)}</A>
        {r.text && <span className="row-text">{joined(r.text)}</span>}
        {r.meta && <span className="row-meta">{joined(r.meta)}</span>}
      </li>
    ))}
  </ul>
)

export const Rows: React.FC<SectionProps & { items: Row[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <RowList items={items} />
  </Section>
)

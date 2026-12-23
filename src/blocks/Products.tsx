import React from 'react'
import { A, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** The company's own list of products; each leads to the service that makes it. */
export const Products: React.FC<SectionProps & { items: Action[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="products">
      {items.map((i) => (
        <li key={i.label}>
          <A href={i.href}>{joined(i.label)}</A>
        </li>
      ))}
    </ul>
  </Section>
)

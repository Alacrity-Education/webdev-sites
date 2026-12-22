import React from 'react'
import { A } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

export const Links: React.FC<SectionProps & { items: Action[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="links">
      {items.map((i) => (
        <li key={i.href}>
          <A href={i.href}>{i.label}</A>
        </li>
      ))}
    </ul>
  </Section>
)

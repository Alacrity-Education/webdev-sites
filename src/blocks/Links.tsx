import React from 'react'
import { A, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** A plain list of links in columns. */
export const Links: React.FC<SectionProps & { links: Action[] }> = ({ links, ...section }) => (
  <Section {...section}>
    <ul className="links">
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{joined(l.label)}</A>
        </li>
      ))}
    </ul>
  </Section>
)

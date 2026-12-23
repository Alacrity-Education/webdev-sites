import React from 'react'
import { A, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Everything the shop prints, each line leading to its place in the price list. */
export const Links: React.FC<SectionProps & { text?: string; items: Action[] }> = ({ text, items, ...section }) => (
  <Section {...section}>
    {text && (
      <p>
        <Md>{text}</Md>
      </p>
    )}
    <ul className="links">
      {items.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </Section>
)

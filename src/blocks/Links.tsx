import React from 'react'
import { A, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Short links side by side, for example the twelve months. */
export const Links: React.FC<SectionProps & { items: Action[]; after?: string }> = ({ items, after, ...section }) => (
  <Section {...section}>
    <ul className="links">
      {items.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
    {after && (
      <p className="more">
        <Md>{after}</Md>
      </p>
    )}
  </Section>
)

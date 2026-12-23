import React from 'react'
import { A, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Site = { title: string; text: string; map: Action }

/** The company's work points side by side, each with a map search. */
export const Sites: React.FC<SectionProps & { items: Site[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="sites">
      {items.map((s) => (
        <li key={s.title}>
          <h3>{joined(s.title)}</h3>
          <p>{joined(s.text)}</p>
          <p>
            <A href={s.map.href}>{s.map.label}</A>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)

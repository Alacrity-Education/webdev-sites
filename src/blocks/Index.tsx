import React from 'react'
import { A } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Every kind of machine as a plain list of links, by category. */
export const Index: React.FC<SectionProps & { items: { title: string; links: Action[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="index">
      {items.map((i) => (
        <div key={i.title}>
          <h3>{i.title}</h3>
          <ul>
            {i.links.map((l) => (
              <li key={l.href}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

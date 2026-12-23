import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Two short lists side by side, each linked to its section. */
export const Pair: React.FC<SectionProps & { items: { title: string; href: string; list: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="pair">
      {items.map((i) => (
        <div key={i.href}>
          <h3>
            <A href={i.href}>{i.title}</A>
          </h3>
          <ul className="bullets">
            {i.list.map((l) => (
              <li key={l}>{joined(l)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

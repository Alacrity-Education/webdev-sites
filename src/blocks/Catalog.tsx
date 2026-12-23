import React from 'react'
import { A, joined } from '@/components/Md'
import { Drawing } from '@/drawings'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text?: string; drawing: string }

/** Products: a drawing, a name and a line of text, each leading to its page. */
export const Catalog: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li key={i.title}>
          <A className="card" href={i.href}>
            <Drawing name={i.drawing} />
            <strong>{joined(i.title)}</strong>
            {i.text && <span>{joined(i.text)}</span>}
          </A>
        </li>
      ))}
    </ul>
  </Section>
)
